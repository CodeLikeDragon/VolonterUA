import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Request } from '../types'
import { apiGet } from '../api'
import StatusBadge from '../components/StatusBadge'
import { useAuth } from '../auth/AuthContext'


function RequestPage() {

    const { id } = useParams()
    const [request, setRequest] = useState<Request | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const { user } = useAuth()

    useEffect(() => {
        apiGet<Request>(`/requests/${id}`)
            .then(data => setRequest(data))
            .catch(() => setError("Не вдалося завантажити запит"))
        .finally(() => setLoading(false))
    }, [id])

    if (loading) return <p>Завантаження...</p>
    if (error) return <p>{error}</p>

    const isMine = request?.created_by === user?.id


    return (
        <div className="max-w-2xl mx-auto">
            <Link to={isMine ? '/requests/me' : '/'} className="text-blue-600 text-sm">
                {isMine ? '← До моїх запитів' : '← До списку'}
            </Link>
            {request ? (
                <div className="bg-white rounded-lg shadow p-6 flex flex-col gap-3">
                    <StatusBadge status={request.status} />
                    <h1 className="text-2xl font-bold">{request.title}</h1>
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
