'use client'

import { useQuery } from '@apollo/client/react'
import { THREAD } from '@/graphql/kicks/thread'

const PAGE = 20

/** A kick with the kicks above it and its replies; loadMore fetches older replies */
export function useThread(id: string) {
  const { data, loading, error, fetchMore } = useQuery(THREAD, {
    variables: { id, first: PAGE },
    notifyOnNetworkStatusChange: true,
  })
  const thread = data?.thread
  const cursor = thread?.replies.next_cursor

  return {
    thread,
    loading,
    error,
    loadMore: () => (cursor && !loading ? fetchMore({ variables: { id, first: PAGE, after: cursor } }) : undefined),
  }
}
