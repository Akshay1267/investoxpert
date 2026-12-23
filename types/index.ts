export type NavLink = {
  label: string
  href: string
  external?: boolean
}

export type FooterColumn = {
  title: string
  links: NavLink[]
}

export type DeveloperMark =
  | 'olympia'
  | 'm3m'
  | 'wordmark'
  | 'dlf'
  | 'sobha'
  | 'omaxe'
  | 'emaar'

export type Developer = {
  id: string
  name: string
  tagline?: string
  mark: DeveloperMark
}

export type PropertyType = 'residential' | 'commercial' | 'plot'
export type PropertyPurpose = 'buy' | 'rent'

export type PropertyListing = {
  id: string
  name: string
  tag: string
  developer: string
  developerTone: 'adani' | 'ace' | 'm3m'
  location: string
  city: string
  price: string
  bhk: string
  possession: string
  score: string
  image: string
  imageAlt: string
  type: PropertyType
  status: 'under-construction' | 'ready'
}

export type MarketCard = {
  city: string
  price: string
  image: string
  imageAlt: string
}

export type Insight = {
  id: string
  title: string
  description: string
  source: 'UNI' | 'Outlook' | 'ZEE NEWS' | 'TIMESPROPERTY'
  image: string
  imageAlt: string
}

export type Award = {
  id: string
  badge: 'Award' | 'Media Coverage'
  title: string
  description: string
  source: 'Economic Times' | 'Media Coverage' | 'ET'
  image: string
  imageAlt: string
}

export type WhyUsPoint = {
  title: string
  description: string
  icon: 'shield' | 'rupee' | 'trend' | 'heart'
  tone: 'rose' | 'green' | 'blue' | 'amber'
}

export type OfficeLocation = {
  id: string
  city: string
  label: 'Head Office' | 'Experience Centre'
  address: string
  image: string
  imageAlt: string
}

export type PresenceStat = {
  icon: 'building' | 'users' | 'handshake' | 'pin'
  value: string
  label: string
  description: string
}

export type Story = {
  id: string
  name: string
  meta: string
  quote: string
  image: string
  imageAlt: string
  videoId?: string
}

export type EventCard = {
  id: string
  title: string
  city: string
  stat: string
  image: string
  imageAlt: string
  wide?: boolean
}

export type JourneyStep = {
  number: string
  title: string
  subtitle: string
  description: string
  image: string
  imageAlt: string
  icon: 'search-home' | 'expert' | 'building-pin' | 'loan' | 'handshake' | 'headset'
  textSide: 'left' | 'right'
}

export type ValuePillar = {
  title: string
  description: string
  icon: 'shield' | 'clipboard' | 'handshake' | 'trophy'
}

export type FaqItem = {
  question: string
  answer: string
}
