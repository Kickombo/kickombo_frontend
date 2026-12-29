// Mirrors backend/docs/frontend_guide/0010_notifications.md
import type { Kick, ReactionType, UserSummary } from './kick'
import type { Match } from './match'

export type NotificationType = 'FOLLOW' | 'REPLY' | 'REKICK' | 'QUOTE' | 'REACTION' | 'MENTION' | 'PREDICTION_SETTLED'
export type NotificationFilter = 'ALL' | 'MENTIONS'

export interface Notification {
  id: string
  type: NotificationType
  reaction: ReactionType | null
  read: boolean
  created_at: string
  actor: UserSummary | null
  kick: Kick | null
  match: (Match & { my_prediction: { outcome: string; is_correct: boolean | null; points: number | null } | null }) | null
}
