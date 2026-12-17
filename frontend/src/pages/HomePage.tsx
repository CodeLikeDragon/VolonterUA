import type { RequestItem } from "../types"
import RequestCard from "../components/RequestCard"

function HomePage() {

    const requests: RequestItem[] = [
        {
            id: 1,
            title: "Потрібні турнікети",
            city: "Київ",
            urgent: true
        },
        {
            id: 2,
            title: "Тепловізор для розвідки",
            city: "Хмельницький",
            urgent: false
        },
        {
            id: 3,
            title: "Потрібний дрон",
            city: "Дніпро",
            urgent: true
        },
        {
            id: 4,
            title: "Потрібні обігрівачі",
            city: "Полтава",
            urgent: false
        },
    ]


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