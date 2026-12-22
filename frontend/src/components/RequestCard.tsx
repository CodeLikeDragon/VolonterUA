import type { RequestItem } from '../types'

interface Props {
  request: RequestItem
}

function RequestCard({ request }: Props) {
  return (
    <div className="bg-white rounded-lg shadow p-5 flex flex-col gap-2 hover:shadow-md transition-shadow">
      {request.status === "NEW" && <span className="bg-blue-400 text-white text-xs px-2 py-1 rounded self-start">Новий</span>}
      {request.status === "IN_PROGRESS" && <span className="bg-yellow-200 text-yellow-700 text-xs px-2 py-1 rounded self-start">В процесі</span>}
      {request.status === "FULFILLED" && <span className="bg-green-500 text-white text-xs px-2 py-1 rounded self-start">Виконаний</span>}
      {request.status === "CANCELED" && <span className="bg-red-400 text-black text-xs px-2 py-1 rounded self-start">Скасований</span>}
      <h2 className="font-bold text-lg">{request.title}</h2>
      <p className="text-slate-500 text-sm">{request.description}</p>
      {request.city && <p className="text-slate-400 text-xs mt-auto">📍 {request.city.name}</p>}    
    </div>
  )
}

export default RequestCard
