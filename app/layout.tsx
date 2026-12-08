import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsappButton } from '@/components/whatsapp-button'
import { localBusinessJsonLd, OG_IMAGE, SITE_URL, webSiteJsonLd } from '@/lib/seo'
import { SITE } from '@/lib/site'
import './globals.css'

/* Fonts are self-hosted (latin subset files from Google Fonts in app/fonts)
 * because next/font/google fails to compile in Next 16.3's dev preview. */
const cormorant = localFont({
  src: './fonts/cormorant-garamond.woff2',
  weight: '300 500',
  style: 'normal',
  variable: '--font-cormorant',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
})

const inter = localFont({
  src: './fonts/inter.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

/* The wordmark face. Italiana — a thin deco display serif with contrast in
 * the curves — letter-spaced and uppercased, is the logo's own typeface
 * (distinct from the Cormorant serif used for page headings). */
const italiana = localFont({
  src: './fonts/italiana.woff2',
  weight: '400',
  style: 'normal',
  variable: '--font-italiana',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
})

/* Title is 53 characters and leads with the primary keyword ("Yoga Studio ...
 * Hout Bay") so it survives Google's ~60 character truncation. "Cape Town"
 * lives in the description instead — adding it here would push the title to 64
 * and get the location clipped off the end. */
const TITLE = 'Amara Moon | Yoga & Wellness Retreat, Hout Bay, Cape Town'

/* 139 characters, carrying the four target terms: yoga, retreat, breathwork
 * and women's circles — each paired with Cape Town via the location clause. */
const DESCRIPTION =
  "Yoga studio and wellness retreat in Hout Bay, Cape Town. Yoga classes, breathwork, women's full moon circles, infrared sauna and forest cabin stays."

/* Google Analytics 4 measurement ID for amaramoon.capetown. */
const GA_MEASUREMENT_ID = 'G-KG31SC5XGR'

export const metadata: Metadata = {
  // Makes every relative canonical, OG and Twitter URL resolve absolutely.
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | Amara Moon, Hout Bay Cape Town',
  },
  description: DESCRIPTION,
  /*
   * No `alternates.canonical` here on purpose. Child pages inherit metadata
   * from this layout, so a canonical set at the root would make every page
   * declare itself a duplicate of the homepage and drop it from the index.
   * Each page sets its own canonical instead.
   */
  generator: 'v0.app',
  verification: {
    google: 'vrR-XPbfWfptTfe_aBB3Nmn-y9hVWZnuWbnMtWDFTf0',
  },
  keywords: [
    'yoga Cape Town',
    'yoga studio Hout Bay',
    'retreat Cape Town',
    'wellness retreat Cape Town',
    'yoga retreat Hout Bay',
    'breathwork Cape Town',
    "women's circle Cape Town",
    'full moon circle Cape Town',
    'Orangekloof wellness hub',
    'yoga classes Cape Town',
    'infrared sauna Hout Bay',
    'studio hire Cape Town',
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'en_ZA',
    url: SITE_URL,
    siteName: SITE.name,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d0f14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark bg-background ${inter.variable} ${cormorant.variable} ${italiana.variable}`}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        {/*
         * LocalBusiness and WebSite structured data. Emitted site-wide with
         * stable @id values so every page reinforces the same entity rather
         * than declaring a new one.
         */}
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD has no other injection point.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([localBusinessJsonLd(), webSiteJsonLd()]),
          }}
        />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsappButton />
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
            <Analytics />
          </>
        )}
      </body>
    </html>
  )
}
