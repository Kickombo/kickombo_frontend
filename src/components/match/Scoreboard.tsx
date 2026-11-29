'use client'

import { useTranslations } from 'next-intl'
import type { Match, MatchEvent } from '@/types/match'
import { MatchClock } from './MatchClock'
import { TeamBadge } from './TeamBadge'

const GOALS = new Set(['GOAL', 'PENALTY_GOAL', 'OWN_GOAL'])

// The concept's scoreboard: LIVE badge, both teams, the big score and who scored
export function Scoreboard({ match }: { match: Match }) {
  const t = useTranslations('match')
  const started = match.status === 'LIVE' || match.status === 'COMPLETED'
  const goals = (match.events ?? []).filter((e) => GOALS.has(e.type))
  const scorers = (teamId: string) =>
    goals
      .filter((e) => e.team_id === teamId)
      .map((e: MatchEvent) => `${t('scorer', { player: e.player_name ?? '', minute: e.minute })}${e.type === 'PENALTY_GOAL' ? ` ${t('penalty')}` : e.type === 'OWN_GOAL' ? ` ${t('ownGoal')}` : ''}`)
      .join(' · ')

  const side = (team: Match['home_team']) => (
    <div className="flex w-24 flex-col items-center gap-1.5 text-center">
      <TeamBadge team={team} />
      <span className="font-bold leading-tight">{team.name}</span>
    </div>
  )

  return (
    <section className="mx-4 rounded-[18px] border border-line bg-surface p-4">
      <div className="mb-2.5 flex justify-center">
        {match.status === 'LIVE' ? (
          <span className="rounded bg-live-strong px-2 py-0.5 text-xs font-extrabold tracking-wide text-white">{t('live', { minute: match.minute ?? 0 })}</span>
        ) : (
          <MatchClock match={match} className="text-xs font-bold text-muted" />
        )}
      </div>
      <div className="flex items-center justify-between">
        {side(match.home_team)}
        <div className="font-display text-[52px] font-extrabold leading-none tracking-wider" aria-live="polite">
          {started ? match.home_score ?? 0 : ''}
          <span className="mx-2 text-muted">{t('versus')}</span>
          {started ? match.away_score ?? 0 : ''}
        </div>
        {side(match.away_team)}
      </div>
      {goals.length > 0 && (
        <div className="mt-3 flex justify-between gap-4 text-xs text-muted">
          <span>{scorers(match.home_team.id)}</span>
          <span className="text-right">{scorers(match.away_team.id)}</span>
        </div>
      )}
    </section>
  )
}
