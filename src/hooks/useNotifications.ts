'use client'

import { useEffect, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { MARK_READ, NOTIFICATIONS, UNREAD_COUNT } from '@/graphql/notifications/documents'
import type { NotificationFilter } from '@/types/notification'

/**
 * The notifications list. Opening it reads everything (decision N6); the rows that
 * were unread when they loaded stay highlighted for this visit.
 */
export function useNotifications(filter: NotificationFilter) {
  const { data, loading, fetchMore } = useQuery(NOTIFICATIONS, { variables: { filter }, notifyOnNetworkStatusChange: true, fetchPolicy: 'cache-and-network' })
  const [markRead] = useMutation(MARK_READ)
  const [fresh, setFresh] = useState<Set<string>>(new Set())
  const page = data?.notifications

  // Remember what was unread, then read it all and clear the count
  useEffect(() => {
    const unread = (page?.items ?? []).filter((n) => !n.read).map((n) => n.id)
    if (!unread.length) return
    setFresh((current) => new Set([...current, ...unread]))
    void markRead({
      update: (cache) => {
        cache.writeQuery({ query: UNREAD_COUNT, data: { unreadNotificationCount: 0 } })
        for (const id of unread) cache.modify({ id: cache.identify({ __typename: 'Notification', id }), fields: { read: () => true } })
      },
    })
  }, [page?.items, markRead])

  return {
    items: page?.items ?? [],
    fresh,
    loading,
    hasMore: Boolean(page?.next_cursor),
    loadMore: () => void (page?.next_cursor && fetchMore({ variables: { filter, after: page.next_cursor } })),
  }
}
