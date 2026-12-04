import { Icon } from '@/components/icons/Icon'
import type { IconName } from '@/components/icons/paths'
import type { Notification } from '@/types/notification'

const REACTION_ICON: Record<string, { icon: IconName; colour: string }> = {
  LIKE: { icon: 'like', colour: 'text-live-text' },
  AGREE: { icon: 'agree', colour: 'text-accent' },
  DISAGREE: { icon: 'disagree', colour: 'text-muted' },
  HOT_TAKE: { icon: 'hotTake', colour: 'text-amber' },
}

// The coloured mark on the left of a notification row
export function NotificationIcon({ notification }: { notification: Notification }) {
  const n = notification
  const { icon, colour } =
    n.type === 'REACTION' ? (REACTION_ICON[n.reaction ?? 'LIKE'] ?? REACTION_ICON.LIKE!)
    : n.type === 'REKICK' ? { icon: 'rekick' as IconName, colour: 'text-accent' }
    : n.type === 'FOLLOW' ? { icon: 'profile' as IconName, colour: 'text-info' }
    : n.type === 'PREDICTION_SETTLED' ? { icon: 'predictions' as IconName, colour: n.match?.my_prediction?.is_correct ? 'text-accent' : 'text-muted' }
    : { icon: 'reply' as IconName, colour: 'text-info' }
  return (
    <span className={`flex w-10 shrink-0 justify-end pt-0.5 ${colour}`}>
      <Icon name={icon} size={26} strokeWidth={2} />
    </span>
  )
}
