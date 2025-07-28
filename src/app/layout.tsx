import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SoccerVerse - The Social Platform for Soccer Fans',
  description: 'Share kicks, make predictions, and engage with soccer fans worldwide. The ultimate social media platform for soccer enthusiasts.',
  keywords: 'soccer, football, social media, predictions, kicks, matches, teams',
  authors: [{ name: 'SoccerVerse Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#22c55e',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
