import type { Metadata } from 'next'
import { Sora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' })

const OG_IMAGE = 'https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/40576b7a-f835-4dc9-84ab-941795f40cf0-ChatGPT%20Image%20May%2010,%202026,%2006_18_33%20PM%20(1).png'

export const metadata: Metadata = {
  title: 'Vero — Verify Any Product in Seconds',
  description: 'Scan any product, extract the NAFDAC number instantly, and verify it against the official registry. Know exactly what you\'re buying.',
  openGraph: {
    title: 'Vero — Verify Any Product in Seconds',
    description: 'Scan any product, extract the NAFDAC number instantly, and verify it against the official registry. Know exactly what you\'re buying.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vero — Verify Any Product in Seconds',
    description: 'Scan any product, extract the NAFDAC number instantly, and verify it against the official registry. Know exactly what you\'re buying.',
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-black ${sora.variable}`}>
      <body className="font-sans antialiased bg-black text-white">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
