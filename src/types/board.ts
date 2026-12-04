// Mirrors backend/docs/frontend_guide/0009_formation_board.md
import type { Team } from './match'

export type SlotRole = 'GK' | 'LB' | 'CB' | 'RB' | 'LWB' | 'RWB' | 'DM' | 'CM' | 'LM' | 'RM' | 'AM' | 'LW' | 'RW' | 'ST' | 'CF'

/** x: own goal line (0) to the opponent's (1); y: left touchline (0) to the right (1) */
export interface FormationSlot {
  index: number
  role: SlotRole
  x: number
  y: number
  label?: string | null
  shirt_number?: number | null
}

export interface Board {
  formation: string | null
  caption: string | null
  team_color: string | null
  team: Team | null
  slots: FormationSlot[]
}

export interface FormationPreset {
  formation: string
  slots: FormationSlot[]
}
