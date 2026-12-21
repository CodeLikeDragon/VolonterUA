const API_URL = import.meta.env.VITE_API_URL


function parseError(data: any): string {
  if (typeof data?.detail === 'string') return data.detail
  if (Array.isArray(data?.detail)) return data.detail[0].msg
  return 'Щось пішло не так'
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(parseError(data))
  }
  return data
}

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(parseError(data))
  }
  return data
}
