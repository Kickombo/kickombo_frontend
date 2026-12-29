'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { KickCard } from '@/components/kick/KickCard'
import { Avatar } from '@/components/ui/Avatar'
import type { Notification } from '@/types/notification'
import { NotificationIcon } from './NotificationIcon'

const KICK_ROWS = ['REPLY', 'QUOTE', 'MENTION']

// One notification. Replies, quotes and mentions show the kick itself (as on X); the rest are a line with a mark
export function NotificationRow({ notification: n, fresh }: { notification: Notification; fresh: boolean }) {
  const t = useTranslations('notifications')
  const tint = fresh ? 'bg-accent/5' : ''
  const kickGone = n.type !== 'FOLLOW' && n.type !== 'PREDICTION_SETTLED' && (!n.kick || n.kick.deleted)
  if (kickGone) return null

  if (KICK_ROWS.includes(n.type)) {
    return (
      <div className={tint}>
        <KickCard kick={n.kick!} />
      </div>
    )
  }

  const bold = (chunk: React.ReactNode) => <b className="font-bold text-fg">{chunk}</b>
  const name = n.actor?.display_name ?? ''
  let href = n.kick ? `/kick/${n.kick.id}` : '/home'
  let line: React.ReactNode
  let extra: React.ReactNode = n.kick?.content ? <p className="mt-1 line-clamp-2 text-muted">{n.kick.content}</p> : null

  if (n.type === 'FOLLOW') {
    href = `/u/${n.actor?.username}`
    line = t.rich('FOLLOW', { name, b: bold })
  } else if (n.type === 'REACTION') {
    line = t.rich(`reaction.${n.reaction ?? 'LIKE'}`, { name, b: bold })
  } else if (n.type === 'REKICK') {
    line = t.rich('REKICK', { name, b: bold })
  } else {
    const m = n.match
    const pick = m?.my_prediction
    href = m ? `/match/${m.id}` : '/leaderboard'
    const match = m ? t('versus', { home: m.home_team.name, away: m.away_team.name }) : ''
    line = t.rich(pick?.is_correct === true ? 'settled.right' : pick?.is_correct === false ? 'settled.wrong' : 'settled.done', { match, b: bold })
    extra = pick?.points != null ? (
      <p className={`mt-1 font-display text-base font-bold ${pick.points >= 0 ? 'text-accent' : 'text-live-text'}`}>{t('settled.points', { points: pick.points })}</p>
    ) : null
  }

  return (
    <Link href={href} className={`flex gap-3 border-b border-line px-4 py-3 text-fg hover:bg-[#080808] hover:text-fg ${tint}`}>
      <NotificationIcon notification={n} />
      <div className="min-w-0 flex-1">
        {n.actor && <Avatar id={n.actor.id} name={n.actor.display_name} url={n.actor.avatar_url} size={32} />}
        <p className={`text-[15px] text-muted ${n.actor ? 'mt-2' : ''}`}>{line}</p>
        {extra}
      </div>
    </Link>
  )
}
