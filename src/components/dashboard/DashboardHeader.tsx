'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useAuthStore } from '@/stores/authStore'

export function DashboardHeader({ name }: { name: string }) {
  const t = useTranslations()
  const logout = useAuthStore((state) => state.logout)
  const router = useRouter()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-2xl font-bold text-soccer-green">{t('common.brandMark')}</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">{t('dashboard.welcome', { name })}</span>
            <button
              onClick={() => {
                logout()
                router.push('/')
              }}
              className="btn-secondary text-sm"
            >
              {t('common.signOut')}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
