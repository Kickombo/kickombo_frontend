import { useTranslations } from 'next-intl'
import type { SampleKick } from '@/mocks/sampleKicks'

const ACTIONS = ['like', 'rekick', 'comment'] as const

export function KickCard({ kick }: { kick: SampleKick }) {
  const t = useTranslations('dashboard.kick')

  return (
    <div className="card">
      <div className="flex items-start space-x-3">
        <div className={`w-10 h-10 ${kick.avatarClass} rounded-full flex items-center justify-center text-white font-semibold`}>
          {kick.initial}
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-semibold">{kick.author}</span>
            <span className="text-gray-500 text-sm">{t('hoursAgo', { count: kick.hoursAgo })}</span>
          </div>
          <p className="text-gray-800 mb-3">{kick.content}</p>
          {kick.prediction && (
            <div className="bg-soccer-green/10 border border-soccer-green/20 rounded-lg p-3 mb-3">
              <p className="text-sm font-medium text-soccer-green">{t('prediction', { pick: kick.prediction.pick })}</p>
              <p className="text-xs text-gray-600">{t('confidence', { percent: kick.prediction.confidence })}</p>
            </div>
          )}
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            {ACTIONS.map((action) => (
              <button key={action} className="hover:text-soccer-green">{t(action)}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
