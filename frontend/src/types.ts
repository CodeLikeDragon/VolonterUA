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

export interface Country {
  id: string
  name: string
  iso_code: string
}

export interface City {
  id: string
  name: string
  region: string
  timezone: string
  country_id: string
}