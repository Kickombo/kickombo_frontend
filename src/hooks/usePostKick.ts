'use client'

import { useMutation } from '@apollo/client/react'
import { CREATE_KICK, CreateKickInput } from '@/graphql/kicks/mutations'

/** Posts a kick and refreshes the feeds and thread that should show it */
export function usePostKick() {
  const [create, { loading }] = useMutation(CREATE_KICK, { refetchQueries: ['Feed', 'Thread', 'MatchThread'] })
  return {
    posting: loading,
    post: async (input: CreateKickInput) => (await create({ variables: { input } })).data?.createKick,
  }
}
