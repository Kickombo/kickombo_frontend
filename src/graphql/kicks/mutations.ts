import { gql, TypedDocumentNode } from '@apollo/client'
import type { Kick, ReactionType } from '@/types/kick'
import { KICK_CARD } from './fragments'

export interface CreateKickInput {
  content?: string
  media_ids?: string[]
  match_id?: string
  reply_to_id?: string
  quoted_kick_id?: string
}

export const CREATE_KICK: TypedDocumentNode<{ createKick: Kick }, { input: CreateKickInput }> = gql`
  mutation CreateKick($input: CreateKickInput!) { createKick(input: $input) { ...KickCard } }
  ${KICK_CARD}
`

export const DELETE_KICK: TypedDocumentNode<{ deleteKick: boolean }, { id: string }> = gql`
  mutation DeleteKick($id: ID!) { deleteKick(id: $id) }
`

type KickResult<K extends string> = TypedDocumentNode<Record<K, Kick>, { kick_id: string; type?: ReactionType }>

export const REACT: KickResult<'react'> = gql`
  mutation React($kick_id: ID!, $type: ReactionType!) { react(kick_id: $kick_id, type: $type) { ...KickCard } }
  ${KICK_CARD}
`
export const UNREACT: KickResult<'unreact'> = gql`
  mutation Unreact($kick_id: ID!) { unreact(kick_id: $kick_id) { ...KickCard } }
  ${KICK_CARD}
`
export const REKICK: KickResult<'rekick'> = gql`
  mutation Rekick($kick_id: ID!) { rekick(kick_id: $kick_id) { ...KickCard } }
  ${KICK_CARD}
`
export const UNDO_REKICK: KickResult<'undoRekick'> = gql`
  mutation UndoRekick($kick_id: ID!) { undoRekick(kick_id: $kick_id) { ...KickCard } }
  ${KICK_CARD}
`
