'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { KickCard } from '@/components/dashboard/KickCard'
import { KickComposer } from '@/components/dashboard/KickComposer'
import { ProfileCard } from '@/components/dashboard/ProfileCard'
import { useAuthReady } from '@/hooks/useAuthReady'
import { SAMPLE_KICKS } from '@/mocks/sampleKicks'
import { useAuthStore } from '@/stores/authStore'

export default function DashboardPage() {
  const t = useTranslations('common')
  const { user, isAuthenticated } = useAuthStore()
  const router = useRouter()
  const authReady = useAuthReady()

  useEffect(() => {
    if (authReady && !isAuthenticated) router.push('/login')
  }, [authReady, isAuthenticated, router])

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-soccer-green mx-auto mb-4"></div>
          <p className="text-gray-600">{t('loading')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={user} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ProfileCard user={user} />
          </div>

          <div className="lg:col-span-2">
            <KickComposer />
            <div className="space-y-6">
              {SAMPLE_KICKS.map((kick) => (
                <KickCard key={kick.id} kick={kick} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
