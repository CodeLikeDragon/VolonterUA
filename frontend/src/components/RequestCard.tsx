import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import type { Request } from '../types'


interface Props {
  request: Request
}

function RequestCard({ request }: Props) {
  
  return (
    <div className="bg-white rounded-lg shadow p-5 flex flex-col gap-2 hover:shadow-md transition-shadow">
      <StatusBadge status={request.status} />
      <Link to={`/requests/${request.id}`}><h2 className="font-bold text-lg">{request.title}</h2></Link>
      <p className="text-slate-500 text-sm">{request.description}</p>
      {request.city && <p className="text-slate-400 text-xs mt-auto">📍 {request.city.name}</p>}    
    </div>
  )
}

export default RequestCard
