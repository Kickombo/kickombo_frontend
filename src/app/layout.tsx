import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, Figtree } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import './globals.css'
import { Providers } from '@/components/providers'

// The concept's faces: Figtree for text, Barlow Condensed for scores, numbers and the wordmark
const figtree = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-figtree' })
const barlow = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-barlow' })

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('metadata')
  const brand = (await getTranslations('common'))('brand')

  return {
    title: t('title'),
    description: t('description'),
    keywords: t('keywords'),
    authors: [{ name: brand }],
    // Added to an iPhone's home screen: opens full screen, titled Kickombo (plan 0003, A1)
    appleWebApp: { capable: true, title: brand, statusBarStyle: 'black-translucent' },
    // Older iPhones only read Apple's own name for "open full screen"
    other: { 'apple-mobile-web-app-capable': 'yes' },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()

  return (
    <html lang={locale} className={`${figtree.variable} ${barlow.variable}`}>
      <body>
        <NextIntlClientProvider>
          <Providers>
            {children}
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
