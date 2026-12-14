export interface RequestItem {
  id: number
  title: string
  city: string
  urgent: boolean
}

export interface TokenResponse {
  access_token: string
  refresh_token: string
  token_type: string
}