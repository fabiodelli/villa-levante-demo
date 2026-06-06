export type Room = {
  id: string
  name: string
  size_sqm: number
  description: string
  view: string
  price_low_season: number
  price_mid_season: number
  price_high_season: number
  image_url?: string
}

export type Service = {
  id: string
  name: string
  category: "included" | "paid"
  description: string
  price?: number
  unit?: string
  hours?: string
  duration?: string
  booking_required?: boolean
  notice?: string
}

export type HotelRules = {
  check_in_from: string
  check_out_by: string
  pets_allowed: boolean
  pets_note?: string
  children_policy: string
  cancellation_policy: string
  payment_policy: string
  smoking_policy?: string
  team_languages?: string[]
}

export type Season = {
  months: string[]
  note: string
}

export type HotelConfig = {
  name: string
  location: string
  type: string
  description: string
  star_rating_equivalent: number
  rooms_count: number
  adult_only: boolean
  seasonal: boolean
  open_from?: string
  open_to?: string
  rooms: Room[]
  services: Service[]
  rules: HotelRules
  seasons: {
    low: Season
    mid: Season
    high: Season
    peak?: { dates: string; note: string }
  }
  languages: string[]
  assistant: {
    name: string
    tone: string
    role: "assistente virtuale"
  }
  contact: {
    email: string
    phone: string
    address: string
  }
}
