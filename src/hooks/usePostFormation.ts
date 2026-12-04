'use client'

import { useMutation } from '@apollo/client/react'
import { FormationInput, POST_FORMATION } from '@/graphql/analysis/documents'

/** Posts a formation board as an analysis kick and refreshes where it shows */
export function usePostFormation() {
  const [post, { loading }] = useMutation(POST_FORMATION, { refetchQueries: ['Feed', 'UserKicks', 'MatchThread'] })
  return {
    posting: loading,
    post: (board: FormationInput, content: string) => post({ variables: { board, content: content.trim() || undefined } }),
  }
}
