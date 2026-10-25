import Link from 'next/link'
import { useTranslations } from 'next-intl'

const FEATURES = ['kicks', 'predictions', 'live'] as const

export default function Home() {
  const t = useTranslations('home')
  const common = useTranslations('common')

  return (
    <main className="min-h-screen bg-gradient-to-br from-soccer-green to-soccer-blue">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-6">
            {common('brandMark')}
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t('tagline')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="bg-white text-soccer-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              {common('signIn')}
            </Link>
            <Link
              href="/register"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-soccer-green transition-colors"
            >
              {common('join')}
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {FEATURES.map((feature) => (
              <div key={feature} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
                <div className="text-3xl mb-4">{t(`features.${feature}.icon`)}</div>
                <h3 className="text-xl font-semibold mb-2">{t(`features.${feature}.title`)}</h3>
                <p className="text-white/80">{t(`features.${feature}.body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
