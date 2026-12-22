import type { RequestItem } from '../types'

interface Props {
  request: RequestItem
}

function RequestCard({ request }: Props) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      {request.status === "NEW" && <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded">Новий</span>}
      {request.status === "IN_PROGRESS" && <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded">В процесі</span>}
      {request.status === "FULFILLED" && <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">Виконаний</span>}
      {request.status === "CANCELED" && <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">Скасований</span>}
      <h2 className="font-bold text-lg">{request.title}</h2>
      <p className="text-slate-500 text-sm">{request.description}</p>
      <p className="text-slate-500 text-sm">{request.city?.name ?? ""}</p>
    </div>
  )
}

export default RequestCard
