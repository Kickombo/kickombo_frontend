'use client'

import { useTranslations } from 'next-intl'
import type { FormationSlot } from '@/types/board'

interface SlotEditorProps {
  slot: FormationSlot
  numberTaken: boolean
  onChange: (change: Partial<FormationSlot>) => void
}

// Name and shirt number for the tapped player
export function SlotEditor({ slot, numberTaken, onChange }: SlotEditorProps) {
  const t = useTranslations('board')
  return (
    <fieldset className="rounded-xl border border-line p-3">
      <legend className="px-1 text-sm font-semibold">{t('player', { role: slot.role })}</legend>
      <div className="flex gap-3">
        <label className="min-w-0 flex-1">
          <span className="mb-1 block text-xs text-muted">{t('playerName')}</span>
          <input value={slot.label ?? ''} maxLength={20} onChange={(e) => onChange({ label: e.target.value })} className="input-field" />
        </label>
        <label className="w-24">
          <span className="mb-1 block text-xs text-muted">{t('shirtNumber')}</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={99}
            value={slot.shirt_number ?? ''}
            onChange={(e) => {
              const n = e.target.value === '' ? null : Math.trunc(Number(e.target.value))
              onChange({ shirt_number: n === null || Number.isNaN(n) ? null : Math.min(99, Math.max(1, n)) })
            }}
            className="input-field"
          />
        </label>
      </div>
      {numberTaken && <p role="alert" className="mt-2 text-sm text-live-text">{t('duplicateNumber', { number: slot.shirt_number ?? 0 })}</p>}
    </fieldset>
  )
}
