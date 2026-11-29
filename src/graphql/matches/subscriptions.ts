import { gql, TypedDocumentNode } from '@apollo/client'
import type { Kick } from '@/types/kick'
import type { Match, MatchEvent } from '@/types/match'
import { KICK_CARD } from '../kicks/fragments'
import { MATCH_CARD, MATCH_EVENT } from './fragments'

// Contract: backend/docs/frontend_guide/0006_matches_and_match_hub.md
export const MATCH_UPDATED: TypedDocumentNode<{ matchUpdated: Match }, { id: string }> = gql`
  subscription MatchUpdated($id: ID!) { matchUpdated(match_id: $id) { ...MatchCard } }
  ${MATCH_CARD}
`

export const MATCH_EVENT_ADDED: TypedDocumentNode<{ matchEventAdded: MatchEvent }, { id: string }> = gql`
  subscription MatchEventAdded($id: ID!) { matchEventAdded(match_id: $id) { ...MatchEventFields } }
  ${MATCH_EVENT}
`

export const LIVE_THREAD_KICK: TypedDocumentNode<{ liveThreadKick: Kick }, { id: string }> = gql`
  subscription LiveThreadKick($id: ID!) { liveThreadKick(match_id: $id) { ...KickCard } }
  ${KICK_CARD}
`
