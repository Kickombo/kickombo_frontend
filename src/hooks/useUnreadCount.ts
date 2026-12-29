'use client'

import { useQuery } from '@apollo/client/react'
import { UNREAD_COUNT } from '@/graphql/notifications/documents'
import { useAuthStore } from '@/stores/authStore'

/** Your unread notifications; kept live by NotificationsLive in the app shell */
export function useUnreadCount(): number {
  const signedIn = useAuthStore((state) => Boolean(state.user))
  const { data } = useQuery(UNREAD_COUNT, { skip: !signedIn })
  return data?.unreadNotificationCount ?? 0
}
