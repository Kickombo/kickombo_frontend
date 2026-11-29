'use client'

import { useQuery } from '@apollo/client/react'
import { LEADERBOARD, LeaderboardPeriod, MY_STANDING } from '@/graphql/predictions/documents'

/** The ranking for a period, best first, plus your own place in it */
export function useLeaderboard(period: LeaderboardPeriod) {
  const board = useQuery(LEADERBOARD, { variables: { period, first: 25 }, notifyOnNetworkStatusChange: true })
  const mine = useQuery(MY_STANDING, { variables: { period } })
  const page = board.data?.leaderboard

  return {
    entries: page?.items ?? [],
    mine: mine.data?.myRank ?? null,
    hasMore: Boolean(page?.next_cursor),
    loading: board.loading,
    loadMore: () =>
      page?.next_cursor && !board.loading ? board.fetchMore({ variables: { period, first: 25, after: page.next_cursor } }) : undefined,
  }
}
