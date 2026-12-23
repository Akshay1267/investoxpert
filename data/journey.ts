import type { JourneyStep } from '@/types'

export const journeySteps: JourneyStep[] = [
  {
    number: '01',
    title: 'Select Property',
    subtitle: 'Find Your Perfect Match',
    description:
      'Browse verified properties and choose the one that fits your needs and budget.',
    image: '/images/journey/step-1.jpg',
    imageAlt: 'Hands reviewing floor plans and drawings on a table',
    icon: 'search-home',
    textSide: 'right',
  },
  {
    number: '02',
    title: 'Meet Our Expert',
    subtitle: 'Guidance Every Step Of The Way',
    description:
      'Get expert advice to help you make the right decision with confidence.',
    image: '/images/journey/step-2.jpg',
    imageAlt: 'An advisor explaining property options to a couple across a table',
    icon: 'expert',
    textSide: 'left',
  },
  {
    number: '03',
    title: 'Visit Property',
    subtitle: 'See It For Yourself',
    description:
      'Schedule a visit and experience the property firsthand before making your choice.',
    image: '/images/journey/step-3.jpg',
    imageAlt: 'Three people looking out over a residential project from an apartment',
    icon: 'building-pin',
    textSide: 'right',
  },
  {
    number: '04',
    title: 'Loan Assistance',
    subtitle: 'Easy Financing Options',
    description:
      'We help you find the right home loan with guidance throughout the process.',
    image: '/images/journey/step-4.jpg',
    imageAlt: 'A home loan application being signed next to a model house',
    icon: 'loan',
    textSide: 'left',
  },
  {
    number: '05',
    title: 'Book Your Home',
    subtitle: 'Make It Yours',
    description:
      'Complete the paperwork with our support and book your new home.',
    image: '/images/journey/step-5.jpg',
    imageAlt: 'A buyer signing documents with an advisor at a desk',
    icon: 'handshake',
    textSide: 'right',
  },
  {
    number: '06',
    title: 'Customer Support',
    subtitle: 'We’re Here for You',
    description:
      'Even after your purchase, we’re here to help with any questions or assistance you need.',
    image: '/images/journey/step-6.jpg',
    imageAlt: 'Support team assisting customers at a service desk',
    icon: 'headset',
    textSide: 'left',
  },
]
