import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fredoka, Nunito } from 'next/font/google'
import Script from 'next/script'
import { BackgroundDecor } from '@/components/site/background-decor'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { getSiteUrl } from '@/lib/quiz-codec'
import './globals.css'

const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-fredoka', weight: ['500', '600', '700'] })
const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito' })

const title = 'Best Friend Dare Quiz 2027 🧸💖 | How Well Do You Know Me?'
const description =
  'Cute Teddy Bestie & Crush Test! Create your own Best Friend Dare Quiz with 50 fun & flirty questions, share it on WhatsApp or Instagram Story, and see who knows you best. Free, no login required.'

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: title, template: '%s | Best Friend Dare Quiz' },
  description,
  keywords: [
    'Best Friend Dare Quiz 2027',
    'How Well Do You Know Me Quiz',
    'Friendship Quiz WhatsApp Link',
    'Cute Teddy Bestie Test',
    'Instagram Story Friendship Dare',
    'Flirty Best Friend Quiz',
    'Bestie quiz',
    'Crush compatibility quiz',
  ],
  applicationName: 'Best Friend Dare Quiz',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title,
    description,
    siteName: 'Best Friend Dare Quiz',
    locale: 'en_US',
    images: [{ url: '/api/og', width: 1200, height: 630, alt: 'Best Friend Dare Quiz 2027' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/api/og'] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffe1ea',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} bg-background`}>
      <head>
        <meta name="google-site-verification" content="dQs5Ijyl4HbBxKNX_xAkYWOKFCosW3FpX1y1A0_kJeI" />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-BFD18WMNMB" strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-BFD18WMNMB');`}
        </Script>
        <BackgroundDecor />
        <SiteHeader />
        <div className="relative flex-1">{children}</div>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
