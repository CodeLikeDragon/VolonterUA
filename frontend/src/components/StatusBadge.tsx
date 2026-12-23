import type { RequestStatus } from "../types";

const statusInfo: Record<RequestStatus, { label: string; color: string }> = {
  NEW: { label: 'Новий', color: 'bg-blue-100 text-blue-700' },
  IN_PROGRESS: { label: 'В процесі', color: 'bg-yellow-200 text-yellow-700' },
  FULFILLED: { label: 'Виконаний', color: 'bg-green-500 text-white' },
  CANCELED: { label: 'Скасований', color: 'bg-red-400 text-black' }
}

interface Props {
  status: RequestStatus
}

function StatusBadge({ status }: Props) {
  const info = statusInfo[status]
  return <span className={`${info.color} text-xs px-2 py-1 rounded self-start`}>{info.label}</span>
}

export default StatusBadge
