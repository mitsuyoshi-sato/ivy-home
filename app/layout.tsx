import './globals.css'

import type { Metadata } from 'next'
import { Inter, Noto_Sans_JP } from 'next/font/google'

import { descriptionOrganization } from '@/app/data/organization'

const inter = Inter({
  display: 'swap',
  style: ['normal'],
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500'],
})

const notosansjp = Noto_Sans_JP({
  display: 'swap',
  style: ['normal'],
  subsets: ['latin'],
  variable: '--font-notosansjp',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ivyho.me'),
  title: {
    default: '愛媛県松山市の太陽光・蓄電池・リフォーム｜株式会社アイビーホーム',
    template: '%s | 株式会社アイビーホーム | 愛媛県',
  },
  description: descriptionOrganization,
  icons: {
    icon: {
      sizes: '96x96',
      type: 'image/png',
      url: '/images/website/favicon-96.png',
    },
  },
  other: {
    'facebook-domain-verification': '7asc08j725wnczc3ibhszzugzeynr3',
  },
  openGraph: {
    title: '愛媛県松山市の太陽光・蓄電池・リフォーム｜株式会社アイビーホーム',
    description: descriptionOrganization,
    url: 'https://www.ivyho.me/',
    siteName: '株式会社アイビーホーム',
    type: 'website',
    images: [
      {
        url: '/images/website/ivy-home.png',
        width: 1200,
        height: 630,
        alt: '株式会社アイビーホーム',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html className={`${inter.variable} ${notosansjp.variable}`} lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  )
}
