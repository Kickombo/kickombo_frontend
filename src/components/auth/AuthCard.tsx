import Link from 'next/link'
import { useTranslations } from 'next-intl'

interface AuthCardProps {
  title: string
  subtitle: string
  children: React.ReactNode
}

// The shared frame of the sign-in and sign-up pages
export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  const t = useTranslations('common')

  return (
    <div className="min-h-screen bg-gradient-to-br from-soccer-green to-soccer-blue flex items-center justify-center p-4">
      <div className="bg-white text-gray-900 rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600">{subtitle}</p>
        </div>

        {children}

        <div className="mt-6 text-center">
          <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm">
            {t('backHome')}
          </Link>
        </div>
      </div>
    </div>
  )
}
