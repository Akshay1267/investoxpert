import type { FooterColumn } from '@/types'

export const siteOrigin = 'https://www.investoxpert.com'

export const siteContact = {
  phoneDisplay: '9880083870',
  phoneIntl: '+91 98800 83870',
  phoneHref: 'tel:+919880083870',
  emailDisplay: 'info@investoxpert.com',
  emailHref: 'mailto:info@investoxpert.com',
  address: 'C-67,2nd Floor, Sector 63, Noida, Uttar Pradesh 201301(U.P)',
  hours: 'Mon - Fri: 9:30 AM - 6:30 PM',
  youtube: 'https://www.youtube.com/channel/UC9MgCc65fGMreSCaUzg96lQ',
} as const

export const siteLinks = {
  about: `${siteOrigin}/about-us`,
  careers: `${siteOrigin}/careers`,
  blog: `${siteOrigin}/blog`,
  privacy: `${siteOrigin}/privacy-policy`,
} as const

export const footerColumns: FooterColumn[] = [
  {
    title: 'Contact Us',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'Careers', href: siteLinks.careers, external: true },
      { label: 'About Us', href: siteLinks.about, external: true },
      { label: 'Contact Us', href: siteContact.emailHref },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Privacy Policy', href: siteLinks.privacy, external: true },
      { label: 'Blog', href: siteLinks.blog, external: true },
    ],
  },
]

export const footerBlurb =
  'InvestoXpert is one of the fastest growing companies in real estate arena offering comprehensive real estate solutions to fulfill myriad requirements of customers.'
