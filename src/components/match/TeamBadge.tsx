import type { Team } from '@/types/match'

// A round badge with the team's code on its colour, as in the concept's scoreboard
export function TeamBadge({ team, size = 52 }: { team: Team; size?: number }) {
  const code = team.short_code ?? team.name.slice(0, 3).toUpperCase()
  if (team.logo_url) {
    // eslint-disable-next-line @next/next/no-img-element -- crests come from the data provider's host
    return <img src={team.logo_url} alt="" width={size} height={size} className="shrink-0 rounded-full bg-raised object-contain p-1" />
  }
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, background: team.primary_color ?? '#3B4A6B', fontSize: Math.round(size * 0.31) }}
      className="inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white"
    >
      {code}
    </span>
  )
}
