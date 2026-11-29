'use client'

import { useCallback, useState } from 'react'
import type { FormationPreset, FormationSlot } from '@/types/board'
import type { Team } from '@/types/match'

/** A board being built: shape, players, club and caption. Changing shape keeps names and numbers by player */
export function useFormationDraft() {
  const [formation, setFormation] = useState<string | null>(null)
  const [slots, setSlots] = useState<FormationSlot[]>([])
  const [team, setTeam] = useState<Team | null>(null)
  const [caption, setCaption] = useState('')
  const [selected, setSelected] = useState<number | null>(null)

  const pickShape = useCallback((preset: FormationPreset) => {
    setFormation(preset.formation)
    setSlots((current) =>
      preset.slots.map((s) => ({ ...s, label: current[s.index]?.label ?? null, shirt_number: current[s.index]?.shirt_number ?? null }))
    )
  }, [])

  const update = (index: number, change: Partial<FormationSlot>) =>
    setSlots((current) => current.map((s) => (s.index === index ? { ...s, ...change } : s)))

  /** Another player already wearing this number, if any */
  const numberTaken = (index: number, number: number | null | undefined) =>
    number != null && slots.some((s) => s.index !== index && s.shirt_number === number)

  const clean = slots.map(({ index, role, x, y, label, shirt_number }) => ({ index, role, x, y, label: label?.trim() || null, shirt_number: shirt_number ?? null }))

  return {
    formation, slots, team, caption, selected,
    pickShape, update, numberTaken, setTeam, setCaption, setSelected,
    hasDuplicateNumbers: slots.some((s) => numberTaken(s.index, s.shirt_number)),
    input: formation ? { formation, slots: clean, team_id: team?.id ?? null, caption: caption.trim() || null } : null,
  }
}
