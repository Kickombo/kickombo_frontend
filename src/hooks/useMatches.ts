'use client'

import { useQuery } from '@apollo/client/react'
import { MATCHES } from '@/graphql/matches/queries'
import type { MatchStatus } from '@/types/match'

/** Matches with one status: live and upcoming soonest first, results most recent first */
export function useMatches(status: MatchStatus, first = 20) {
  const { data, loading, error, fetchMore } = useQuery(MATCHES, { variables: { status, first }, notifyOnNetworkStatusChange: true })
  const page = data?.matches
  return {
    matches: page?.items ?? [],
    hasMore: Boolean(page?.next_cursor),
    loading,
    error,
    loadMore: () => (page?.next_cursor && !loading ? fetchMore({ variables: { status, first, after: page.next_cursor } }) : undefined),
  }
}
