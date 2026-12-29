import { useTranslations } from 'next-intl'
import { TeamBadge } from '@/components/match/TeamBadge'
import type { Board } from '@/types/board'
import { Pitch, slotPosition } from './Pitch'
import { PlayerDot } from './PlayerDot'

// The board on an ANALYSIS kick (concept: Tactics Lab's 4-3-3 card)
export function FormationBoardView({ board }: { board: Board }) {
  const t = useTranslations('board')
  return (
    <figure className="mt-3 overflow-hidden rounded-2xl border border-line">
      <Pitch>
        {board.slots.map((slot) => (
          <span key={slot.index} style={slotPosition(slot.x, slot.y)} className="absolute -translate-x-1/2 -translate-y-[10px] sm:-translate-y-[14px]">
            <PlayerDot slot={slot} teamColor={board.team_color} />
          </span>
        ))}
        {board.caption && (
          <span className="absolute bottom-[6%] left-[5%] rounded-md bg-black/65 px-2 py-1 text-xs font-bold sm:text-[13px]">{board.caption}</span>
        )}
      </Pitch>
      <figcaption className="flex flex-wrap items-center gap-2 px-3 py-2.5 text-[13px] text-muted">
        <span>{t('label')}</span>
        {board.formation && <span className="font-display text-[15px] font-bold text-fg">{board.formation}</span>}
        {board.team && (
          <span className="ml-auto inline-flex items-center gap-1.5 text-fg">
            <TeamBadge team={board.team} size={20} />
            {board.team.name}
          </span>
        )}
      </figcaption>
    </figure>
  )
}
