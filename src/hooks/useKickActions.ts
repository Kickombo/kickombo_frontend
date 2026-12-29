'use client'

import { useMutation } from '@apollo/client/react'
import { DELETE_KICK, REACT, REKICK, UNDO_REKICK, UNREACT } from '@/graphql/kicks/mutations'
import type { Kick, ReactionType } from '@/types/kick'

/**
 * Reactions, rekicks and delete for one kick. Each mutation returns the kick,
 * and Apollo updates every place it is shown (it is cached once by id).
 */
export function useKickActions(kick: Kick) {
  const [react] = useMutation(REACT)
  const [unreact] = useMutation(UNREACT)
  const [rekick] = useMutation(REKICK)
  const [undoRekick] = useMutation(UNDO_REKICK)
  const [remove] = useMutation(DELETE_KICK)
  const variables = { kick_id: kick.id }

  return {
    // Tapping your current reaction removes it; another one replaces it
    toggleReaction: (type: ReactionType) =>
      kick.viewer?.reaction === type ? unreact({ variables }) : react({ variables: { ...variables, type } }),
    toggleRekick: () => (kick.viewer?.rekicked ? undoRekick({ variables }) : rekick({ variables })),
    remove: () =>
      remove({
        variables: { id: kick.id },
        // The kick leaves feeds; its threads show the deleted placeholder
        refetchQueries: ['Feed', 'Thread'],
      }),
  }
}
