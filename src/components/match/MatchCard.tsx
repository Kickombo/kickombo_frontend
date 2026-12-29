import Link from 'next/link'
import type { Match } from '@/types/match'
import { MatchClock } from './MatchClock'

// The concept's small score card (live strip, right rail, match lists)
export function MatchCard({ match, className = '' }: { match: Match; className?: string }) {
  const started = match.status === 'LIVE' || match.status === 'COMPLETED'
  const row = (name: string, score: number | null) => (
    <div className="flex justify-between gap-2 text-sm font-semibold">
      <span className="truncate">{name}</span>
      {started && <span className="font-display text-[17px] font-bold leading-5">{score ?? 0}</span>}
    </div>
  )
  return (
    <Link href={`/match/${match.id}`} className={`block rounded-xl border border-line bg-surface px-2.5 py-2 text-fg hover:border-line-strong hover:text-fg ${className}`}>
      <div className="mb-1 flex justify-between gap-2 text-[11px] text-muted">
        <span className="truncate">{match.competition.short_name ?? match.competition.name}</span>
        <MatchClock match={match} />
      </div>
      {row(match.home_team.name, match.home_score)}
      {row(match.away_team.name, match.away_score)}
    </Link>
  )
}
