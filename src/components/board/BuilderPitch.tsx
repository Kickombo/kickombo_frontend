'use client'

import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import type { FormationSlot } from '@/types/board'
import { Pitch, slotPosition } from './Pitch'
import { PlayerDot } from './PlayerDot'

interface BuilderPitchProps {
  slots: FormationSlot[]
  teamColor: string | null
  selected: number | null
  onMove: (index: number, x: number, y: number) => void
  onSelect: (index: number) => void
}

const clamp = (n: number) => Math.round(Math.min(1, Math.max(0, n)) * 1000) / 1000
// Below this many pixels a press is a tap (select), not a drag
const TAP = 4

// The pitch with players you can drag (mouse or finger) and tap to edit
export function BuilderPitch({ slots, teamColor, selected, onMove, onSelect }: BuilderPitchProps) {
  const t = useTranslations('board')
  const pitch = useRef<HTMLDivElement>(null)
  const drag = useRef<{ index: number; startX: number; startY: number; moved: boolean } | null>(null)

  const toBoard = (clientX: number, clientY: number) => {
    const box = pitch.current!.getBoundingClientRect()
    // The playing area sits 4% inside the pitch edge (see slotPosition)
    return { x: clamp(((clientX - box.left) / box.width - 0.04) / 0.92), y: clamp(((clientY - box.top) / box.height - 0.04) / 0.92) }
  }

  return (
    <Pitch ref={pitch} className="rounded-2xl">
      {slots.map((slot) => (
        <button
          key={slot.index}
          type="button"
          aria-label={`${t('player', { role: slot.role })}${slot.label ? `, ${slot.label}` : ''}`}
          aria-pressed={selected === slot.index}
          style={slotPosition(slot.x, slot.y)}
          className="absolute -translate-x-1/2 -translate-y-[14px] cursor-grab touch-none p-1 active:cursor-grabbing"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { index: slot.index, startX: e.clientX, startY: e.clientY, moved: false }
          }}
          onPointerMove={(e) => {
            const d = drag.current
            if (!d || d.index !== slot.index) return
            if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < TAP) return
            d.moved = true
            const { x, y } = toBoard(e.clientX, e.clientY)
            onMove(slot.index, x, y)
          }}
          onPointerUp={() => {
            if (drag.current && !drag.current.moved) onSelect(slot.index)
            drag.current = null
          }}
          onKeyDown={(e) => {
            // Arrow keys nudge the player, for keyboard users
            const step = 0.02
            const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key]
            if (!delta) return
            e.preventDefault()
            onMove(slot.index, clamp(slot.x + delta[0]!), clamp(slot.y + delta[1]!))
          }}
        >
          <PlayerDot slot={slot} teamColor={teamColor} selected={selected === slot.index} />
        </button>
      ))}
    </Pitch>
  )
}
