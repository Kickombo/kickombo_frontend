'use client'

import { useMutation } from '@apollo/client/react'
import { BLOCK, MUTE, UNBLOCK, UNMUTE } from '@/graphql/safety/documents'

// Everything that shows people or their kicks refreshes after a block or mute
const refetchQueries = ['Feed', 'Profile', 'UserKicks', 'Thread', 'MatchThread', 'Notifications', 'UnreadNotificationCount', 'Followers', 'Following']

/** Block, unblock, mute and unmute someone (backend guide 0011) */
export function useSafetyActions() {
  const options = { refetchQueries, awaitRefetchQueries: true }
  const [block] = useMutation(BLOCK, options)
  const [unblock] = useMutation(UNBLOCK, options)
  const [mute] = useMutation(MUTE, options)
  const [unmute] = useMutation(UNMUTE, options)
  const run = (action: typeof block) => (userId: string) => action({ variables: { user_id: userId } })
  return { block: run(block), unblock: run(unblock), mute: run(mute), unmute: run(unmute) }
}
