'use client'

import Link from 'next/link'
import { useFormatter, useTranslations } from 'next-intl'
import type { UserPrediction } from '@/graphql/profiles/documents'

// One line of the profile's Predictions tab, as on the concept: ✓ / ✗ / … badge, match, pick, points
export function PredictionRow({ prediction }: { prediction: UserPrediction }) {
  const t = useTranslations('profile.prediction')
  const format = useFormatter()
  const m = prediction.match
  const pick = prediction.outcome === 'DRAW' ? t('draw') : prediction.outcome === 'HOME_WIN' ? m.home_team.name : m.away_team.name
  const state =
    m.status === 'LIVE' ? t('live', { home: m.home_score ?? 0, away: m.away_score ?? 0 })
    : m.status === 'COMPLETED' ? t('finished', { home: m.home_score ?? 0, away: m.away_score ?? 0 })
    : t('upcoming', { when: format.dateTime(new Date(m.start_time), { weekday: 'short', hour: '2-digit', minute: '2-digit' }) })
  const settled = prediction.is_correct !== null
  const badge = !settled ? 'bg-raised text-muted' : prediction.is_correct ? 'bg-accent text-black' : 'bg-[#3A3F45] text-fg'
  const mark = !settled ? '…' : prediction.is_correct ? '✓' : '✗'

  return (
    <Link href={`/match/${m.id}`} className="flex items-center gap-3 border-b border-line px-4 py-3 text-fg hover:bg-[#080808] hover:text-fg">
      <span aria-label={t(!settled ? 'open' : prediction.is_correct ? 'won' : 'lost')}
        className={`inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold ${badge}`}>
        {mark}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate font-bold">{t('versus', { home: m.home_team.name, away: m.away_team.name })}</div>
        <div className="truncate text-[13px] text-muted">
          {t('picked', { pick })} · {state}
        </div>
      </div>
      <span className={`font-display text-base font-bold ${m.status === 'LIVE' ? 'text-muted' : (prediction.points ?? 0) >= 0 ? 'text-accent' : 'text-live-text'}`}>
        {m.status === 'LIVE' ? t('liveBadge') : prediction.points !== null ? t('points', { points: prediction.points }) : ''}
      </span>
    </Link>
  )
}
