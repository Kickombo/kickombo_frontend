import { readableOn } from '@/lib/colour'
import type { FormationSlot } from '@/types/board'

const KEEPER = '#FFB547'
const DEFAULT = '#E7E9EA'

interface PlayerDotProps {
  slot: FormationSlot
  teamColor: string | null
  size?: 'sm' | 'md'
  selected?: boolean
}

// A player: shirt number on the team's colour (the keeper always amber), name underneath
export function PlayerDot({ slot, teamColor, size = 'md', selected = false }: PlayerDotProps) {
  const background = slot.role === 'GK' ? KEEPER : (teamColor ?? DEFAULT)
  const dot = size === 'sm' ? 'h-5 w-5 text-[11px]' : 'h-5 w-5 text-[11px] sm:h-7 sm:w-7 sm:text-[13px]'
  return (
    <span className="flex flex-col items-center">
      <span
        style={{ background, color: readableOn(background) }}
        className={`${dot} flex items-center justify-center rounded-full font-display font-bold shadow-[0_0_0_2px_#0E3B27] ${selected ? 'ring-2 ring-accent ring-offset-2 ring-offset-pitch' : ''}`}
      >
        {slot.shirt_number ?? ''}
      </span>
      {slot.label && (
        <span className="mt-0.5 max-w-[72px] truncate rounded bg-black/55 px-1 text-[10px] font-semibold leading-tight text-white sm:text-[11px]">
          {slot.label}
        </span>
      )}
    </span>
  )
}
