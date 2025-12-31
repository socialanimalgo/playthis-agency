import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://playthis.agency'),
  title: {
    default: 'PlayThis Agency - Expert Web App Development',
    template: '%s | PlayThis Agency'
  },
  description: 'PlayThis Agency specializes in building cutting-edge web applications. From DJ request platforms to streaming services and job portals, we bring your digital vision to life.',
  keywords: ['web development', 'webapp development', 'custom software', 'digital agency', 'web applications', 'software development'],
  authors: [{ name: 'PlayThis Agency' }],
  creator: 'PlayThis Agency',
  publisher: 'PlayThis Agency',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://playthis.agency',
    siteName: 'PlayThis Agency',
    title: 'PlayThis Agency - Expert Web App Development',
    description: 'Building cutting-edge web applications that transform businesses. Specializing in custom platforms, streaming services, and enterprise solutions.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PlayThis Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PlayThis Agency - Expert Web App Development',
    description: 'Building cutting-edge web applications that transform businesses.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
