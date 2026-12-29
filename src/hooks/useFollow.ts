'use client'

import { useMutation } from '@apollo/client/react'
import { FOLLOW, UNFOLLOW } from '@/graphql/profiles/documents'

/** Follow or unfollow; the profile (counts, button) and follow lists refresh after */
export function useFollow() {
  const refetchQueries = ['Profile', 'Followers', 'Following']
  const [follow, { loading: a }] = useMutation(FOLLOW, { refetchQueries })
  const [unfollow, { loading: b }] = useMutation(UNFOLLOW, { refetchQueries })
  return {
    busy: a || b,
    toggle: (userId: string, following: boolean) => (following ? unfollow : follow)({ variables: { user_id: userId } }),
  }
}
