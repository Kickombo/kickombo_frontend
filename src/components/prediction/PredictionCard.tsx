'use client'

import Link from 'next/link'
import { useFormatter, useNow, useTranslations } from 'next-intl'
import { TeamBadge } from '@/components/match/TeamBadge'
import type { Kick } from '@/types/kick'
import { OUTCOMES, isOpen, shareOf } from './outcomeLabel'

// The concept's prediction card inside a PREDICTION kick (board: Web home feed, kick 2)
export function PredictionCard({ kick }: { kick: Kick }) {
  const t = useTranslations('prediction')
  const format = useFormatter()
  // Ticks each minute so "closes in" stays current, and gives relativeTime its reference time
  const now = useNow({ updateInterval: 60_000 })
  const prediction = kick.prediction
  if (!prediction || !kick.author) return null
  const match = prediction.match
  const open = isOpen(match)
  const name = kick.author.display_name.split(' ')[0]
  const label = (o: (typeof OUTCOMES)[number]) =>
    t(`outcomes.${o}`, { team: o === 'HOME_WIN' ? match.home_team.name : match.away_team.name })

  return (
    <div className="mt-3 rounded-2xl border border-line p-3.5">
      <div className="mb-3 flex justify-between gap-2 text-[13px] text-muted">
        <span className="truncate">{[match.competition.short_name ?? match.competition.name, match.round].filter(Boolean).join(' · ')}</span>
        <span className="shrink-0">
          {format.dateTime(new Date(match.start_time), { weekday: 'short', hour: '2-digit', minute: '2-digit' })}
          {open && ` · ${t('closesIn', { time: format.relativeTime(new Date(match.start_time), now) })}`}
        </span>
      </div>
      <div className="mb-3.5 flex items-center justify-between">
        <span className="flex items-center gap-2.5">
          <TeamBadge team={match.home_team} size={36} />
          <span className="font-bold">{match.home_team.name}</span>
        </span>
        <span className="font-display text-lg font-bold text-muted">{t('versus')}</span>
        <span className="flex items-center gap-2.5">
          <span className="font-bold">{match.away_team.name}</span>
          <TeamBadge team={match.away_team} size={36} />
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {OUTCOMES.map((o) => {
          const share = shareOf(match, o)
          const picked = prediction.outcome === o
          return (
            <div key={o} className={`relative h-[38px] overflow-hidden rounded-lg bg-raised ${picked ? 'shadow-[inset_0_0_0_2px_var(--color-accent)]' : ''}`}>
              <div style={{ width: `${share}%` }} className={`absolute inset-y-0 left-0 ${picked ? 'bg-[#1E5A3C]' : 'bg-[#2A3A33]'}`} />
              <div className={`relative flex h-full items-center justify-between px-3 ${picked ? 'font-bold' : 'font-semibold'}`}>
                <span>
                  {label(o)}
                  {picked && ` · ${t('authorsPick', { name })}`}
                </span>
                <span>{t('percent', { percent: share })}</span>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 text-[13px] text-muted">
        <span>
          {t('count', { count: match.split.total })} · {t('confidence', { name, percent: Math.round(prediction.confidence * 100) })}
        </span>
        {open ? (
          <Link href={`/match/${match.id}`} className="shrink-0 rounded-full border border-accent px-3.5 py-1.5 text-[13px] font-bold text-accent hover:bg-accent/10">
            {t('makePick')}
          </Link>
        ) : (
          <span className="shrink-0">{t('closed')}</span>
        )}
      </div>
    </div>
  )
}
