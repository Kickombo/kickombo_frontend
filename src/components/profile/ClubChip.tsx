import { TeamBadge } from '@/components/match/TeamBadge'
import type { Team } from '@/types/match'

// A favourite club as the concept's small chip: badge and name
export function ClubChip({ team }: { team: Team }) {
  return (
    <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-line bg-raised pl-1 pr-2.5 text-[13px] font-semibold">
      <TeamBadge team={team} size={20} />
      {team.name}
    </span>
  )
}
