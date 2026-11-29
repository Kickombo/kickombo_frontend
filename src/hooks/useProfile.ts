'use client'

import { useQuery } from '@apollo/client/react'
import { PROFILE } from '@/graphql/profiles/documents'
import { useAuthStore } from '@/stores/authStore'

/** A profile by @username; null when there's no such person or a block hides it */
export function useProfile(username: string) {
  const { data, loading, error } = useQuery(PROFILE, { variables: { username } })
  return { profile: data?.profile ?? null, loading, error }
}

/** Your own profile, kept in the cache so an edit (new avatar, name) shows everywhere at once */
export function useMyProfile() {
  const username = useAuthStore((state) => state.user?.username)
  const { data } = useQuery(PROFILE, { variables: { username: username ?? '' }, skip: !username })
  return data?.profile ?? null
}
