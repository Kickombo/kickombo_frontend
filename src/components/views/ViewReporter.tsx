'use client'

import { useEffect } from 'react'
import { gql, TypedDocumentNode } from '@apollo/client'
import { useMutation } from '@apollo/client/react'
import { viewQueue } from '@/lib/views/ViewQueue'
import { useAuthStore } from '@/stores/authStore'

const RECORD_VIEWS: TypedDocumentNode<{ recordViews: number }, { ids: string[] }> = gql`
  mutation RecordViews($ids: [ID!]!) { recordViews(kick_ids: $ids) }
`
const EVERY_MS = 10_000

// Mounted once in the app shell: sends what was seen every 10 seconds and when the page is hidden (decision V3)
export function ViewReporter() {
  const signedIn = useAuthStore((state) => Boolean(state.user))
  const [record] = useMutation(RECORD_VIEWS)

  useEffect(() => {
    if (!signedIn) return
    // A failed batch (e.g. over the rate limit) is dropped quietly: not worth telling anyone
    const send = () => {
      while (viewQueue.size) void record({ variables: { ids: viewQueue.take() } }).catch(() => undefined)
    }
    const onHide = () => document.visibilityState === 'hidden' && send()
    const timer = setInterval(send, EVERY_MS)
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('pagehide', send)
    return () => {
      send()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('pagehide', send)
    }
  }, [signedIn, record])
  return null
}
