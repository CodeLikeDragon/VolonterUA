import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import type { Request } from '../types'
import { apiGet } from '../api'


function RequestPage() {

    const { id } = useParams()
    const [request, setRequest] = useState<Request | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        apiGet<Request>(`/requests/${id}`)
            .then(data => setRequest(data))
            .catch(() => setError("Помилка завантаження запитів"))
        .finally(() => setLoading(false))
    }, [id])

    if (loading) return <p>Завантаження...</p>
    if (error) return <p>{error}</p>


    return (
        <div>
            {request ? (
                <div>
                    <h1>{request.title}</h1>
                    <p>{request.description}</p>
                    {request.city && <p>City: {request.city.name}</p>}
                </div>
            ) : (
                <p>Не вдалося завантажити запит</p>
            )}
        </div>
    )
}

export default RequestPage
