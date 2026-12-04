'use client'

import { useEffect } from 'react'
import { useQuery } from '@apollo/client/react'
import { MATCH } from '@/graphql/matches/queries'
import { MATCH_EVENT_ADDED, MATCH_UPDATED } from '@/graphql/matches/subscriptions'
import type { Match } from '@/types/match'

/**
 * One match, kept live: score, minute and status replace the cached match
 * (so every card showing it updates), and new goals and cards are appended.
 */
export function useMatch(id: string) {
  const { data, loading, error, subscribeToMore } = useQuery(MATCH, { variables: { id } })

  useEffect(() => {
    const stopUpdates = subscribeToMore({ document: MATCH_UPDATED, variables: { id } })
    const stopEvents = subscribeToMore({
      document: MATCH_EVENT_ADDED,
      variables: { id },
      updateQuery: (prev, { subscriptionData }) => {
        const event = subscriptionData.data?.matchEventAdded
        // Apollo types the cached data as partial; it is the full shape this hook queried
        const match = (prev as { match: Match | null }).match
        if (!event || !match || match.events?.some((e) => e.id === event.id)) return prev as never
        return { match: { ...match, events: [...(match.events ?? []), event].sort((a, b) => a.minute - b.minute) } } as never
      },
    })
    return () => {
      stopUpdates()
      stopEvents()
    }
  }, [id, subscribeToMore])

  return { match: data?.match ?? null, loading, error }
}
