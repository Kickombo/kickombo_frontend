'use client'

import { useTranslations } from 'next-intl'
import { UserBadges } from '@/components/badges/UserBadges'
import { useSignOut } from '@/hooks/useSignOut'
import type { User } from '@/stores/authStore'

export function DashboardHeader({ user }: { user: User }) {
  const t = useTranslations()
  const signOut = useSignOut()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-2xl font-bold text-soccer-green">{t('common.brandMark')}</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 inline-flex items-center gap-1">
              {t('dashboard.welcome', { name: user.display_name || user.username })}
              <UserBadges user={user} />
            </span>
            <button
              onClick={signOut}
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
