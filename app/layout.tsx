import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Top Real Estate Consultants for Smart Property Investment | InvestoXpert',
  description:
    'InvestoXpert is India’s trusted real estate advisory — from property selection and expert guidance to site visits, documentation, home loans and post-purchase support.',
  applicationName: 'InvestoXpert',
  icons: {
    icon: [{ url: '/images/favicon.png', type: 'image/png', sizes: '128x128' }],
    apple: '/images/apple-icon.png',
  },
  openGraph: {
    title: 'InvestoXpert — India’s #1 Real Estate Partner',
    description:
      'Trusted by 10,000+ property buyers. Expert guidance, verified properties and end-to-end support from first visit to move-in.',
    type: 'website',
    siteName: 'InvestoXpert',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0a1310',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} bg-background`}>
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
