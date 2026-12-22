import type { RequestItem, RequestsPage } from "../types"
import RequestCard from "../components/RequestCard"
import { useEffect, useState } from "react"
import { apiGet } from "../api"


function HomePage() {

    const [requests, setRequests] = useState<RequestItem[]>([])

    useEffect(() => {
    apiGet<RequestsPage>('/requests')
        .then(data => setRequests(data.items))
        .catch(error => console.error(error))
    }, [])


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