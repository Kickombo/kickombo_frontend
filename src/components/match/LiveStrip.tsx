'use client'

import { useMatches } from '@/hooks/useMatches'
import { MatchCard } from './MatchCard'

// Phones: a row of live (then upcoming) score cards under the feed tabs (concept: Mobile home feed)
export function LiveStrip() {
  const live = useMatches('LIVE', 5)
  const upcoming = useMatches('UPCOMING', 3)
  const matches = [...live.matches, ...upcoming.matches]
  if (!matches.length) return null

  return (
    <div className="flex gap-2 overflow-x-auto border-b border-line px-4 py-2.5 md:hidden">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} className="w-[168px] shrink-0" />
      ))}
    </div>
  )
}
