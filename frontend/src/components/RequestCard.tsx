import { Link } from 'react-router-dom';
import type { Request, RequestStatus } from '../types'

interface Props {
  request: Request
}

const statusInfo: Record<RequestStatus, { label: string; color: string }> = {
  NEW: { label: 'Новий', color: 'bg-blue-100 text-blue-700' },
  IN_PROGRESS: { label: 'В процесі', color: 'bg-yellow-200 text-yellow-700' },
  FULFILLED: { label: 'Виконаний', color: 'bg-green-500 text-white' },
  CANCELED: { label: 'Скасований', color: 'bg-red-400 text-black' }
}

function RequestCard({ request }: Props) {
  const status = statusInfo[request.status]
  
  return (
    <div className="bg-white rounded-lg shadow p-5 flex flex-col gap-2 hover:shadow-md transition-shadow">
      <span className={`${status.color} text-xs px-2 py-1 rounded self-start`}>{status.label}</span>
      <Link to={`/requests/${request.id}`}><h2 className="font-bold text-lg">{request.title}</h2></Link>
      <p className="text-slate-500 text-sm">{request.description}</p>
      {request.city && <p className="text-slate-400 text-xs mt-auto">📍 {request.city.name}</p>}    
    </div>
  )
}

export default RequestCard
