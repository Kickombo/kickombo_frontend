'use client'

import { useTranslations } from 'next-intl'
import type { FormationPreset } from '@/types/board'

export function ShapePicker({ presets, value, onPick }: { presets: FormationPreset[]; value: string | null; onPick: (preset: FormationPreset) => void }) {
  const t = useTranslations('board')
  return (
    <div role="radiogroup" aria-label={t('shape')} className="flex flex-wrap gap-1.5">
      {presets.map((preset) => (
        <button
          key={preset.formation}
          type="button"
          role="radio"
          aria-checked={preset.formation === value}
          aria-label={t('shapeOption', { formation: preset.formation })}
          onClick={() => onPick(preset)}
          className={`h-9 rounded-full border px-3.5 font-display text-[15px] font-bold ${
            preset.formation === value ? 'border-accent bg-accent/10 text-accent' : 'border-line text-fg hover:bg-raised'
          }`}
        >
          {preset.formation}
        </button>
      ))}
    </div>
  )
}
