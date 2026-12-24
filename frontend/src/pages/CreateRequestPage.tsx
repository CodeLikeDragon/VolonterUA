import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { apiPost } from "../api"
import SelectGeo from "../components/SelectGeo"


function CreateRequestPage() {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    const [countryId, setCountryId] = useState("")
    const [cityId, setCityId] = useState("")

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!title.trim()) {
            setError("Додайте заголовок")
            return
        }

        setError('')
        setLoading(true)
        
        try {
            const created = await apiPost<{ id: string }>('/requests', { title, description, city_id: cityId || null })
            navigate(`/requests/${created.id}`)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Помилка')
        } finally {
            setLoading(false)
        }
    }


    return (
        <div className="max-w-lg mx-auto">
            <Link to="/requests/me" className="text-blue-600 text-sm hover:underline">← До моїх запитів</Link>

            <form onSubmit={handleSubmit} className="mt-3 bg-white p-6 rounded-lg shadow flex flex-col gap-5">
                <h1 className="text-2xl font-bold">Новий запит</h1>

                <div className="flex flex-col gap-1">
                    <label htmlFor="title" className="text-sm font-medium text-slate-700">Назва запиту</label>
                    <input
                        type="text"
                        id="title"
                        placeholder="Наприклад, потрібен генератор"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        maxLength={200}
                        className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="description" className="text-sm font-medium text-slate-700">Опис</label>
                    <textarea
                        id="description"
                        placeholder="Що саме потрібно, скільки і для кого"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        rows={5}
                        className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <SelectGeo
                    countryId={countryId}
                    cityId={cityId}
                    setCountryId={setCountryId}
                    setCityId={setCityId}
                />

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white rounded py-2 font-medium hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Створення..." : "Створити запит"}
                </button>
            </form>
        </div>
    )
}

export default CreateRequestPage
