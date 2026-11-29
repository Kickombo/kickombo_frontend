'use client'

import { useEffect } from 'react'
import { useQuery } from '@apollo/client/react'
import { MATCH_THREAD } from '@/graphql/matches/queries'
import { LIVE_THREAD_KICK } from '@/graphql/matches/subscriptions'
import type { FeedItem, Page } from '@/types/kick'

const PAGE = 20

/** A match's live thread: newest first, new kicks pushed in at the top as they're posted */
export function useMatchThread(matchId: string) {
  const { data, loading, error, fetchMore, subscribeToMore } = useQuery(MATCH_THREAD, {
    variables: { match_id: matchId, first: PAGE },
    notifyOnNetworkStatusChange: true,
  })

  useEffect(
    () =>
      subscribeToMore({
        document: LIVE_THREAD_KICK,
        variables: { id: matchId },
        updateQuery: (prev, { subscriptionData }) => {
          const kick = subscriptionData.data?.liveThreadKick
          // Apollo types the cached data as partial; it is the full shape this hook queried
          const thread = (prev as { matchThread?: Page<FeedItem> }).matchThread
          if (!kick || !thread || thread.items.some((item) => item.kick.id === kick.id)) return prev as never
          const item = { __typename: 'FeedItem', id: `k:${kick.id}`, at: kick.created_at, kick, rekicked_by: null }
          return { matchThread: { ...thread, items: [item, ...thread.items] } } as never
        },
      }),
    [matchId, subscribeToMore]
  )

  const page = data?.matchThread
  return {
    items: page?.items ?? [],
    hasMore: Boolean(page?.next_cursor),
    loading,
    error,
    loadMore: () =>
      page?.next_cursor && !loading ? fetchMore({ variables: { match_id: matchId, first: PAGE, after: page.next_cursor } }) : undefined,
  }
}
