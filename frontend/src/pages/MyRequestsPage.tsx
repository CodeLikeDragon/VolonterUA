import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import type { Request } from "../types"
import { apiGet } from "../api"
import RequestCard from "../components/RequestCard"


function MyRequestsPage() {

    const [requests, setRequests] = useState<Request[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        apiGet<Request[]>('/requests/me')
            .then(data => setRequests(data))
            .catch(() => setError("Помилка завантаження запитів"))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <p>Завантаження...</p>
    if (error) return <p>{error}</p>

    return (
        <div>
            <div className="flex items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-bold">Мої запити</h1>
                <Link to="/requests/new" className="bg-blue-600 text-white text-sm font-medium rounded px-4 py-2 hover:bg-blue-700">
                    + Створити запит
                </Link>
            </div>

            {requests.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-10 text-center">
                    <p className="font-medium">У вас ще немає запитів</p>
                    <p className="text-slate-500 text-sm mt-1">Створіть перший, і волонтери зможуть його побачити.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {requests.map(r => <RequestCard key={r.id} request={r} />)}
                </div>
            )}
        </div>
    )
}

export default MyRequestsPage
