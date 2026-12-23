import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Request } from '../types'
import { apiGet } from '../api'
import StatusBadge from '../components/StatusBadge'


function RequestPage() {

    const { id } = useParams()
    const [request, setRequest] = useState<Request | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        apiGet<Request>(`/requests/${id}`)
            .then(data => setRequest(data))
            .catch(() => setError("Не вдалося завантажити запит"))
        .finally(() => setLoading(false))
    }, [id])

    if (loading) return <p>Завантаження...</p>
    if (error) return <p>{error}</p>


    return (
        <div>
            <Link to="/" className="text-blue-600 text-sm">← До списку</Link>
            {request ? (
                <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6 flex flex-col gap-3">
                    <StatusBadge status={request.status} />
                    <h1 className="text-2xl font-bold">{request.title}</h1>
                    <p className="___">{request.description}</p>
                    <p className="text-slate-500 text-sm">{request.description}</p>
                        {request.city && <p className="text-slate-400 text-xs">📍 {request.city.name}</p>}
                </div>
            ) : (
                <p>Не вдалося завантажити запит</p>
            )}
        </div>
    )
}

export default RequestPage
