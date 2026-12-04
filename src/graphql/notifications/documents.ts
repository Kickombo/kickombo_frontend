import { gql, TypedDocumentNode } from '@apollo/client'
import type { Page } from '@/types/kick'
import type { Notification, NotificationFilter } from '@/types/notification'
import { KICK_CARD, USER_SUMMARY } from '../kicks/fragments'
import { MATCH_CARD } from '../matches/fragments'

// Contract: backend/docs/frontend_guide/0010_notifications.md
const NOTIFICATION_FIELDS = gql`
  fragment NotificationFields on Notification {
    id type reaction read created_at
    actor { ...UserSummaryFields }
    kick { ...KickCard }
    match { ...MatchCard my_prediction { outcome is_correct points } }
  }
  ${USER_SUMMARY}
  ${KICK_CARD}
  ${MATCH_CARD}
`

export const NOTIFICATIONS: TypedDocumentNode<{ notifications: Page<Notification> }, { filter: NotificationFilter; after?: string | null }> = gql`
  query Notifications($filter: NotificationFilter, $after: String) {
    notifications(filter: $filter, first: 20, after: $after) { items { ...NotificationFields } next_cursor }
  }
  ${NOTIFICATION_FIELDS}
`

export const UNREAD_COUNT: TypedDocumentNode<{ unreadNotificationCount: number }, Record<string, never>> = gql`
  query UnreadNotificationCount { unreadNotificationCount }
`

export const MARK_READ: TypedDocumentNode<{ markNotificationsRead: number }, Record<string, never>> = gql`
  mutation MarkNotificationsRead { markNotificationsRead }
`

export const NOTIFICATION_ADDED: TypedDocumentNode<{ notificationAdded: Notification }, Record<string, never>> = gql`
  subscription NotificationAdded { notificationAdded { ...NotificationFields } }
  ${NOTIFICATION_FIELDS}
`
