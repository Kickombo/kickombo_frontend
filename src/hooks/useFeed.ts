'use client'

import { useQuery } from '@apollo/client/react'
import { FEED } from '@/graphql/feeds/feed'
import type { FeedKind } from '@/types/kick'

const PAGE = 20

/** One feed, newest first; loadMore fetches the next page (cached pages are merged) */
export function useFeed(kind: FeedKind) {
  const { data, loading, error, fetchMore, refetch } = useQuery(FEED, {
    variables: { kind, first: PAGE },
    notifyOnNetworkStatusChange: true,
  })
  const page = data?.feed

  return {
    items: page?.items ?? [],
    hasMore: Boolean(page?.next_cursor),
    loading,
    error,
    refresh: () => refetch({ kind, first: PAGE, after: null }),
    loadMore: () =>
      page?.next_cursor && !loading ? fetchMore({ variables: { kind, first: PAGE, after: page.next_cursor } }) : undefined,
  }
}
