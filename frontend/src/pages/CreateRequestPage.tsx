import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { apiPost } from "../api"


function CreateRequestPage() {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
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
            const created = await apiPost<{ id: string }>('/requests', { title, description })
            navigate(`/requests/${created.id}`)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Помилка')
        } finally {
            setLoading(false)
        }
    }


  return (
       <form onSubmit={handleSubmit} className="max-w-sm mx-auto bg-white p-6 rounded-lg shadow flex flex-col gap-4 ">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Назва запиту
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Опис
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 px-3 py-2"
          />
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          {loading ? "Створення..." : "Створити запит"}
        </button>
      </form>
    )
}

export default CreateRequestPage
