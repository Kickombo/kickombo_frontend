'use client'

import { useFormatter, useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import type { IconName } from '@/components/icons/paths'
import type { Kick, ReactionType } from '@/types/kick'

const PILLS: { type: Exclude<ReactionType, 'LIKE'>; icon: IconName; colour: string; count: (k: Kick) => number }[] = [
  { type: 'AGREE', icon: 'agree', colour: 'text-accent', count: (k) => k.reactions.agree },
  { type: 'DISAGREE', icon: 'disagree', colour: 'text-muted', count: (k) => k.reactions.disagree },
  { type: 'HOT_TAKE', icon: 'hotTake', colour: 'text-hot', count: (k) => k.reactions.hot_take },
]

interface ReactionPillsProps {
  kick: Kick
  onToggle: (type: ReactionType) => void
}

// Agree / Disagree / Hot take, as in the concept's hot-take kick; yours has an accent border
export function ReactionPills({ kick, onToggle }: ReactionPillsProps) {
  const t = useTranslations('kick.reactions')
  const format = useFormatter()

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {PILLS.map((pill) => {
        const mine = kick.viewer?.reaction === pill.type
        return (
          <button
            key={pill.type}
            type="button"
            aria-pressed={mine}
            disabled={!kick.viewer}
            onClick={() => onToggle(pill.type)}
            className={`inline-flex h-[34px] items-center gap-1.5 rounded-full border px-3.5 text-sm text-fg hover:bg-raised ${mine ? 'border-accent' : 'border-line'}`}
          >
            <span className={pill.colour}>
              <Icon name={pill.icon} size={16} strokeWidth={2} />
            </span>
            {t(pill.type)}
            <b>{format.number(pill.count(kick), { notation: 'compact' })}</b>
          </button>
        )
      })}
    </div>
  )
}
