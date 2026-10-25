import { gql, TypedDocumentNode } from '@apollo/client'

export type MatchStatus = 'UPCOMING' | 'LIVE' | 'COMPLETED' | 'POSTPONED' | 'CANCELLED'

export interface LiveMatch {
  __typename: 'Match'
  id: string
  status: MatchStatus
  minute: number | null
  home_score: number | null
  away_score: number | null
  start_time: string
}

export interface MatchUpdatedData {
  matchUpdated: LiveMatch
}

export interface MatchUpdatedVariables {
  id: string
}

// Contract: backend/docs/frontend_guide/0001_realtime_subscriptions.md
export const MATCH_UPDATED: TypedDocumentNode<MatchUpdatedData, MatchUpdatedVariables> = gql`
  subscription MatchUpdated($id: ID!) {
    matchUpdated(match_id: $id) {
      id
      status
      minute
      home_score
      away_score
      start_time
    }
  }
`
