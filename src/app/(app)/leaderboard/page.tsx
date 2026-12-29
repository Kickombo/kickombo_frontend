'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { UserBadges } from '@/components/badges/UserBadges'
import { LoadMore } from '@/components/feed/LoadMore'
import { AppShell } from '@/components/shell/AppShell'
import { PageHeader } from '@/components/shell/PageHeader'
import { Avatar } from '@/components/ui/Avatar'
import type { LeaderboardPeriod } from '@/graphql/predictions/documents'
import { useLeaderboard } from '@/hooks/useLeaderboard'
import { useRequireAuth } from '@/hooks/useRequireAuth'

const PERIODS: LeaderboardPeriod[] = ['WEEK', 'SEASON']

function Board({ period, myId }: { period: LeaderboardPeriod; myId: string }) {
  const t = useTranslations('prediction.board')
  const board = useLeaderboard(period)

  return (
    <div>
      <div className="border-b border-line px-4 py-3 text-sm">
        {board.mine ? (
          <span className="font-semibold">
            {t('standing', { rank: board.mine.rank, points: board.mine.points, correct: board.mine.correct, settled: board.mine.settled })}
          </span>
        ) : (
          <span className="text-muted">{t('unranked')}</span>
        )}
      </div>
      {!board.loading && !board.entries.length && <p className="px-8 py-10 text-center text-muted">{t('empty')}</p>}
      <ol>
        {board.entries.map((entry) => (
          <li key={entry.user.id}>
            <Link href={`/u/${entry.user.username}`} className={`flex items-center gap-3 border-b border-line px-4 py-3 text-fg hover:text-fg ${entry.user.id === myId ? 'bg-accent/5' : 'hover:bg-[#080808]'}`}>
            <span className="w-8 text-right font-display text-xl font-bold text-muted">{entry.rank}</span>
            <Avatar id={entry.user.id} name={entry.user.display_name} url={entry.user.avatar_url} size={40} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1 font-bold">
                <span className="truncate">{entry.user.display_name}</span>
                <UserBadges user={entry.user} />
              </div>
              <div className="text-[13px] text-muted">{t('record', { correct: entry.correct, settled: entry.settled })}</div>
            </div>
            <span className="font-display text-xl font-extrabold text-accent">{t('points', { points: entry.points })}</span>
            </Link>
          </li>
        ))}
      </ol>
      <LoadMore hasMore={board.hasMore} loading={board.loading} onLoad={() => void board.loadMore()} />
    </div>
  )
}

// Who calls it best: this week and the season (backend guide 0007)
export default function LeaderboardPage() {
  const t = useTranslations('prediction.board')
  const user = useRequireAuth()
  const [period, setPeriod] = useState<LeaderboardPeriod>('WEEK')
  if (!user) return null

  return (
    <AppShell>
      <PageHeader title={t('title')} />
      <div role="tablist" className="flex border-b border-line">
        {PERIODS.map((p) => (
          <button key={p} type="button" role="tab" aria-selected={p === period} onClick={() => setPeriod(p)}
            className={`flex h-[50px] flex-1 flex-col items-center justify-end ${p === period ? 'font-bold text-fg' : 'text-muted'}`}>
            <span className="pb-3">{t(p)}</span>
            <span className={`h-1 w-12 rounded-sm ${p === period ? 'bg-accent' : 'bg-transparent'}`} />
          </button>
        ))}
      </div>
      <Board key={period} period={period} myId={user.id} />
    </AppShell>
  )
}
