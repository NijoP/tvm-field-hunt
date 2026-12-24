export type Segment = 'A' | 'B' | 'C' | 'D'
export type Risk = 'High' | 'Medium' | 'Low'

export interface Business {
  stop_id: string
  segment: string
  seq: number
  name: string
  industry_category: string
  category_slug: string
  category: string
  side: string
  priority: number
  open_dec25: string
  lat: number | null
  lon: number | null
  landmark_or_address: string
  phone: string
  website: string
  what_they_do: string
  likely_blockers: string
  confidence: string
  universal_link: string
  ai_factory_product: string
  ecosystem_model: string
  entry_question: string
  decision_maker_flag: string
  christmas_friday_risk: string
  audit_note: string
  starting_offer: string
  google_maps: string
  pin: string
  folder: string
  risk: Risk
}

export interface Industry {
  slug: string
  label: string
  universal_link: string
  ai_factory_product: string
  entry_question: string
  count: number
  top_count: number
  sample_stops: { stop_id: string; name: string }[]
  has_deck: boolean
  has_brief: boolean
}

export interface DocMeta {
  id: string
  path: string
  group: string
  title: string
}

export interface Contact {
  value: string | null
  status: string
  source: string | null
}

export interface Enrichment {
  phone: Contact
  whatsapp: Contact
  email: Contact
  website: Contact
  instagram: Contact
  owner: { name: string | null; role: string | null; status: string; source: string | null; ask_for: string | null }
  current_offering: string | null
  digital_footprint: string | null
  limitations: { text: string; basis: 'observed' | 'hypothesis'; source: string | null }[]
  trading_status: string | null
  sources: string[]
}
