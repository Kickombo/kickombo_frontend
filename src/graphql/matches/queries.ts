import { gql, TypedDocumentNode } from '@apollo/client'
import type { FeedItem, Page } from '@/types/kick'
import type { Match, MatchStatus } from '@/types/match'
import { KICK_CARD, USER_SUMMARY } from '../kicks/fragments'
import { MATCH_CARD, MATCH_EVENT } from './fragments'

export const MATCHES: TypedDocumentNode<{ matches: Page<Match> }, { status: MatchStatus; first?: number; after?: string | null }> = gql`
  query Matches($status: MatchStatus!, $first: Int, $after: String) {
    matches(status: $status, first: $first, after: $after) { items { ...MatchCard } next_cursor }
  }
  ${MATCH_CARD}
`

export const MATCH: TypedDocumentNode<{ match: Match | null }, { id: string }> = gql`
  query Match($id: ID!) {
    match(id: $id) { ...MatchCard events { ...MatchEventFields } my_prediction { id outcome confidence kick_id } }
  }
  ${MATCH_CARD}
  ${MATCH_EVENT}
`

export const MATCH_THREAD: TypedDocumentNode<{ matchThread: Page<FeedItem> }, { match_id: string; first?: number; after?: string | null }> = gql`
  query MatchThread($match_id: ID!, $first: Int, $after: String) {
    matchThread(match_id: $match_id, first: $first, after: $after) {
      items { id at kick { ...KickCard } rekicked_by { ...UserSummaryFields } }
      next_cursor
    }
  }
  ${KICK_CARD}
  ${USER_SUMMARY}
`
