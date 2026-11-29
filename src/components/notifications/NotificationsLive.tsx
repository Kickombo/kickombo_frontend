'use client'

import { useApolloClient, useSubscription } from '@apollo/client/react'
import { NOTIFICATIONS, NOTIFICATION_ADDED, UNREAD_COUNT } from '@/graphql/notifications/documents'
import { useAuthStore } from '@/stores/authStore'
import type { NotificationFilter } from '@/types/notification'

const MENTION_TYPES = ['MENTION', 'REPLY']

// Mounted once in the app shell: each new notification bumps the count and joins any list already loaded
export function NotificationsLive() {
  const client = useApolloClient()
  const signedIn = useAuthStore((state) => Boolean(state.user))

  useSubscription(NOTIFICATION_ADDED, {
    skip: !signedIn,
    onData: ({ data }) => {
      const added = data.data?.notificationAdded
      if (!added) return
      client.cache.updateQuery({ query: UNREAD_COUNT }, (prev) => prev && { unreadNotificationCount: prev.unreadNotificationCount + 1 })
      const filters: NotificationFilter[] = MENTION_TYPES.includes(added.type) ? ['ALL', 'MENTIONS'] : ['ALL']
      for (const filter of filters) {
        client.cache.updateQuery({ query: NOTIFICATIONS, variables: { filter } }, (prev) => {
          if (!prev || prev.notifications.items.some((n) => n.id === added.id)) return prev
          return { notifications: { ...prev.notifications, items: [added, ...prev.notifications.items] } }
        })
      }
    },
  })
  return null
}
