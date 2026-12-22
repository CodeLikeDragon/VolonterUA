const API_URL = import.meta.env.VITE_API_URL


function parseError(data: any): string {
  if (typeof data?.detail === 'string') return data.detail
  if (Array.isArray(data?.detail)) return data.detail[0].msg
  return 'Щось пішло не так'
}

async function refreshTokens(): Promise<boolean> {
  const refresh = localStorage.getItem('refresh_token')
  if (!refresh) return false

  const response = await fetch(`${API_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: refresh }),
  })
  if (!response.ok) return false

  const data = await response.json()
  localStorage.setItem('access_token', data.access_token)
  if (data.refresh_token) {
    localStorage.setItem('refresh_token', data.refresh_token)
  }
  return true
}

// якщо одночасно впало кілька запитів, оновлюємо токен лише один раз
let refreshing: Promise<boolean> | null = null

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  retry = true,
): Promise<T> {

  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  const token = localStorage.getItem('access_token')

  if (token) headers['Authorization'] = `Bearer ${token}`

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (response.status === 401 && retry && !path.startsWith('/auth/')) {
    if (!refreshing) {
      refreshing = refreshTokens().finally(() => { refreshing = null })
    }
    const ok = await refreshing
    if (ok) return request<T>(method, path, body, false)
    window.dispatchEvent(new Event('auth:logout'))
  }

  if (response.status === 204) return undefined as T

  const data = await response.json()
  if (!response.ok) throw new Error(parseError(data))
  return data
}

export const apiGet = <T>(path: string) => request<T>('GET', path)
export const apiPost = <T>(path: string, body: unknown) => request<T>('POST', path, body)
