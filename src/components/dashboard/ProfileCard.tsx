import { useTranslations } from 'next-intl'
import { UserBadges } from '@/components/badges/UserBadges'
import type { User } from '@/stores/authStore'

export function ProfileCard({ user }: { user: User }) {
  const t = useTranslations('dashboard.profile')

  const rows = [
    { label: t('username'), value: user.username },
    { label: t('email'), value: user.email },
  ]

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        {t('title')}
        <UserBadges user={user} />
      </h2>
      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <p className="text-sm text-gray-600">{row.label}</p>
            <p className="font-medium">{row.value}</p>
          </div>
        ))}
        <div>
          <p className="text-sm text-gray-600">{t('credibility')}</p>
          <p className="font-medium text-soccer-green">{user.credibility_score}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('status')}</p>
          <p className="font-medium">
            {user.email_verified ? (
              <span className="text-soccer-green">{t('verified')}</span>
            ) : (
              <span className="text-soccer-yellow">{t('pending')}</span>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
