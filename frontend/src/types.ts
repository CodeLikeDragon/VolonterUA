export type RequestStatus = "NEW" | "IN_PROGRESS" | "FULFILLED" | "CANCELED"

export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  city_id: string
  is_active: boolean
  created_at: string
  updated_at: string
  email_verified_at: string | null
  birth_date: string
  gender: "MALE" | "FEMALE"
  about: string
}

export interface Request {
  id: string
  title: string
  description: string | null
  status: RequestStatus
  city: City | null
  created_by: string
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

export interface RequestsPage {
  items: Request[]
  total: number
}
