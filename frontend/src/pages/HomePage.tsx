import type { RequestItem, RequestsPage } from "../types"
import RequestCard from "../components/RequestCard"
import { useEffect, useState } from "react"
import { apiGet } from "../api"


function HomePage() {

    const [requests, setRequests] = useState<RequestItem[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
    apiGet<RequestsPage>('/requests')
        .then(data => setRequests(data.items))
        .catch(() => setError("Помилка завантаження запитів"))
        .finally(() => setLoading(false))
    }, [])

    if (loading) return <p>Завантаження...</p>
    if (error) return <p>{error}</p>
    if (requests.length === 0) return <p>Немає запитів</p>

  return (
    <div>
        <h1 className="text-2xl font-bold mb-4">Список запитів</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {requests.map(r => <RequestCard key={r.id} request={r} />)}
        </div>
    </div>
    )
}   

export default HomePage