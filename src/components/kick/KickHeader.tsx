import { useTranslations } from 'next-intl'
import { UserBadges } from '@/components/badges/UserBadges'
import type { KickType, UserSummary } from '@/types/kick'
import { HeatLabel } from './HeatLabel'
import { RelativeTime } from './RelativeTime'

const LABEL: Partial<Record<KickType, string>> = { ANALYSIS: 'bg-info', PREDICTION: 'bg-amber' }

interface KickHeaderProps {
  author: UserSummary
  createdAt: string
  type: KickType
  heat?: number
}

// Name, badges, @handle · time, and the ANALYSIS / PREDICTION label
export function KickHeader({ author, createdAt, type, heat = 0 }: KickHeaderProps) {
  const t = useTranslations('kick')
  const label = LABEL[type]

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1">
      <span className="truncate font-bold">{author.display_name}</span>
      <UserBadges user={author} />
      <span className="truncate text-muted">
        {t('handle', { username: author.username })} · <RelativeTime iso={createdAt} />
      </span>
      {label && type !== 'STANDARD' && (
        <span className={`ml-2 rounded px-1.5 py-0.5 text-xs font-bold text-black ${label}`}>{t(`types.${type}`)}</span>
      )}
      <HeatLabel heat={heat} />
    </div>
  )
}
