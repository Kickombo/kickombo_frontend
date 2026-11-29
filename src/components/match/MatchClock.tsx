'use client'

import { useFormatter, useTranslations } from 'next-intl'
import type { Match } from '@/types/match'

// "67'" while live, "FT" when finished, else the kick-off day and time
export function MatchClock({ match, className = '' }: { match: Match; className?: string }) {
  const t = useTranslations('match')
  const format = useFormatter()
  const text =
    match.status === 'LIVE' ? t('minute', { minute: match.minute ?? 0 })
    : match.status === 'COMPLETED' ? t('fullTime')
    : match.status === 'POSTPONED' ? t('postponed')
    : match.status === 'CANCELLED' ? t('cancelled')
    : format.dateTime(new Date(match.start_time), { weekday: 'short', hour: '2-digit', minute: '2-digit' })
  return <span className={`${match.status === 'LIVE' ? 'font-bold text-live-text' : ''} ${className}`}>{text}</span>
}
