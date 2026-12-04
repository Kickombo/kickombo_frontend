'use client'

import { useMutation } from '@apollo/client/react'
import { SET_AVATAR, SET_COVER, SET_FAVOURITE_TEAMS, UPDATE_PROFILE } from '@/graphql/profiles/documents'
import { mediaApi } from '@/lib/api'
import { MediaProbe } from '@/lib/media/MediaProbe'
import type { Profile } from '@/types/profile'

/** Edits your profile; every call returns the whole profile, which updates the cache everywhere */
export function useEditProfile() {
  const [update] = useMutation(UPDATE_PROFILE)
  const [setAvatar] = useMutation(SET_AVATAR)
  const [setCover] = useMutation(SET_COVER)
  // Kicks show your avatar too, so they refetch after a new photo
  const [setTeams] = useMutation(SET_FAVOURITE_TEAMS, { refetchQueries: ['Feed'] })

  const upload = async (file: File) => mediaApi.upload(file, await MediaProbe.probe(file))

  return {
    update: (input: Partial<Pick<Profile, 'display_name' | 'bio' | 'location' | 'website'>>) => update({ variables: { input } }),
    avatar: async (file: File) => setAvatar({ variables: { media_id: await upload(file) }, refetchQueries: ['Feed', 'UserKicks'] }),
    cover: async (file: File) => setCover({ variables: { media_id: await upload(file) } }),
    teams: (ids: string[]) => setTeams({ variables: { team_ids: ids } }),
  }
}
