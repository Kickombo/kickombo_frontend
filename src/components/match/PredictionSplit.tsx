'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { PickButtons } from '@/components/prediction/PickButtons'
import type { Match } from '@/types/match'

// "Fans predict the final result": home / draw / away as one bar (concept: Match Hub)
export function PredictionSplit({ match }: { match: Match }) {
  const t = useTranslations('match.split')
  const format = useFormatter()
  const { home_win, draw, away_win, total } = match.split
  const pct = (n: number) => (total ? Math.round((n * 100) / total) : 0)
  const code = (team: Match['home_team']) => team.short_code ?? team.name

  return (
    <div className="border-b border-line px-4 py-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-bold">{t('title')}</span>
        {total > 0 && <span className="text-xs text-muted">{t('votes', { count: total })}</span>}
      </div>
      {total === 0 ? (
        <p className="text-sm text-muted">{t('empty')}</p>
      ) : (
        <div className="flex h-[30px] overflow-hidden rounded-lg text-xs font-bold">
          <span style={{ width: `${pct(home_win)}%` }} className="flex min-w-fit items-center bg-accent pl-2.5 text-black">
            {t('side', { team: code(match.home_team), percent: format.number(pct(home_win)) })}
          </span>
          <span style={{ width: `${pct(draw)}%` }} className="flex min-w-fit items-center justify-center bg-[#5B6168] px-1 text-white">
            {t('draw', { percent: pct(draw) })}
          </span>
          <span className="flex min-w-fit flex-1 items-center justify-center bg-[#2B5BB8] px-1 text-white">
            {t('side', { team: code(match.away_team), percent: pct(away_win) })}
          </span>
        </div>
      )}
      <PickButtons match={match} />
    </div>
  )
}
