import Link from 'next/link'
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
  /** False inside a quoted kick, which is already one link (a link can't hold another) */
  linkName?: boolean
}

// Name, badges, @handle · time, and the ANALYSIS / PREDICTION label
export function KickHeader({ author, createdAt, type, heat = 0, linkName = true }: KickHeaderProps) {
  const t = useTranslations('kick')
  const tp = useTranslations('prediction')
  const label = LABEL[type]

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1">
      {linkName ? (
        <Link href={`/u/${author.username}`} className="truncate font-bold text-fg hover:text-fg hover:underline">
          {author.display_name}
        </Link>
      ) : (
        <span className="truncate font-bold">{author.display_name}</span>
      )}
      <UserBadges user={author} />
      <span className="truncate text-muted">
        {t('handle', { username: author.username })} · <RelativeTime iso={createdAt} />
      </span>
      {label && type !== 'STANDARD' && (
        <span className={`ml-2 rounded px-1.5 py-0.5 text-xs font-bold text-black ${label}`}>{t(`types.${type}`)}</span>
      )}
      <HeatLabel heat={heat} />
      {type === 'PREDICTION' && (
        <span className="ml-auto text-xs text-muted">
          {tp('credibility')}{' '}
          <span className="font-bold text-accent">
            {author.predictions_settled < 10 ? tp('newPredictor') : Math.round(author.credibility_score)}
          </span>
        </span>
      )}
    </div>
  )
}
