import type { PropertyListing, PropertyPurpose, PropertyType } from '@/types'

export const projectFilters = [
  'Newest',
  'Highest ROI',
  'Luxury',
  'Ready to Move',
  'Under construction',
] as const

export type ProjectFilter = (typeof projectFilters)[number]

export const properties: PropertyListing[] = [
  {
    id: 'samsara-vilasa',
    name: 'Samsara Vilasa 2.0',
    tag: 'Luxury',
    developer: 'adani',
    developerTone: 'adani',
    location: 'Sector 63, Gurgaon',
    city: 'Gurgaon',
    price: '₹ 4.97 Cr* Onwards',
    bhk: '3,4 BHK',
    possession: 'Dec 2027',
    score: '9.3/10',
    image: '/images/properties/samsara.png',
    imageAlt: 'Landscaped township with a colourful children’s play area and residential towers at golden hour',
    type: 'residential',
    status: 'under-construction',
  },
  {
    id: 'ace-the-nest',
    name: 'Ace The Nest Noida',
    tag: 'New Launch',
    developer: 'ACE',
    developerTone: 'ace',
    location: 'Sector 22A, Greater Noida',
    city: 'Noida',
    price: '₹ 55 Lakhs* Onwards',
    bhk: '1 BHK residences',
    possession: 'Dec 2026',
    score: '8.5/10',
    image: '/images/properties/ace.png',
    imageAlt: 'Cluster of beige high-rise residential towers at dusk',
    type: 'residential',
    status: 'under-construction',
  },
  {
    id: 'm3m-capital',
    name: 'M3M Capital Gurgaon',
    tag: 'Premium',
    developer: 'M3M',
    developerTone: 'm3m',
    location: 'Sector 113, Gurugram',
    city: 'Gurugram',
    price: '₹ 2.93 Cr* Onwards',
    bhk: '2,4 BHK residences',
    possession: 'Dec 2026',
    score: '8.5/10',
    image: '/images/properties/m3m-capital.png',
    imageAlt: 'Glass residential towers above a brightly lit retail podium at dusk',
    type: 'residential',
    status: 'under-construction',
  },
  {
    id: 'emaar-urban-oasis',
    name: 'Emaar Urban Oasis',
    tag: 'High ROI',
    developer: 'M3M',
    developerTone: 'm3m',
    location: 'Sector 71, Gurgaon',
    city: 'Gurgaon',
    price: '₹ 4 Cr* Onwards',
    bhk: '3,4 BHK residences',
    possession: 'Dec 2027',
    score: '8.3/10',
    image: '/images/properties/emaar.png',
    imageAlt: 'Two sleek residential towers glowing at blue hour behind a tree silhouette',
    type: 'residential',
    status: 'under-construction',
  },
]

export const propertyTypes: { value: PropertyType; label: string }[] = [
  { value: 'residential', label: 'Resendential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'plot', label: 'Plot' },
]

export const propertyPurposes: { value: PropertyPurpose; label: string }[] = [
  { value: 'buy', label: 'Buy' },
  { value: 'rent', label: 'Rent' },
]
