'use client'

import { useSubscription } from '@apollo/client/react'
import { MATCH_UPDATED } from '@/graphql/subscriptions/matchUpdated'

/**
 * Live state (status, minute, score) of one match. Every component showing
 * this match updates too, because Apollo's cache stores it once by id.
 */
export function useLiveMatch(matchId: string) {
  const { data, error, loading } = useSubscription(MATCH_UPDATED, {
    variables: { id: matchId },
  })

  return { match: data?.matchUpdated ?? null, error, waiting: loading }
}
