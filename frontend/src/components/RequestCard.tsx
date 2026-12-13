import type { RequestItem } from '../types'

interface Props {
  request: RequestItem
}

function RequestCard({ request }: Props) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      {request.urgent && <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded">Терміново</span>}
      <h2 className="font-bold text-lg">{request.title}</h2>
      <p className="text-slate-500 text-sm">{request.city}</p>
    </div>
  )
}

export default RequestCard
