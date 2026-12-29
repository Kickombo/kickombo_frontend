import { gql, TypedDocumentNode } from '@apollo/client'
import type { Outcome, Page, UserSummary } from '@/types/kick'
import { USER_SUMMARY } from '../kicks/fragments'

// Contract: backend/docs/frontend_guide/0007_predictions_and_leaderboard.md
export interface PredictVariables {
  match_id: string
  outcome: Outcome
  confidence?: number
  share?: boolean
  content?: string
}

export const PREDICT: TypedDocumentNode<{ predict: { id: string; outcome: Outcome; kick_id: string | null } }, PredictVariables> = gql`
  mutation Predict($match_id: ID!, $outcome: Outcome!, $confidence: Float, $share: Boolean, $content: String) {
    predict(match_id: $match_id, outcome: $outcome, confidence: $confidence, share: $share, content: $content) { id outcome kick_id }
  }
`

export const WITHDRAW_PREDICTION: TypedDocumentNode<{ withdrawPrediction: boolean }, { match_id: string }> = gql`
  mutation WithdrawPrediction($match_id: ID!) { withdrawPrediction(match_id: $match_id) }
`

export type LeaderboardPeriod = 'WEEK' | 'SEASON'

export interface LeaderboardEntry {
  rank: number
  points: number
  correct: number
  settled: number
  user: UserSummary
}

export const LEADERBOARD: TypedDocumentNode<{ leaderboard: Page<LeaderboardEntry> }, { period: LeaderboardPeriod; first?: number; after?: string | null }> = gql`
  query Leaderboard($period: LeaderboardPeriod!, $first: Int, $after: String) {
    leaderboard(period: $period, first: $first, after: $after) {
      items { rank points correct settled user { ...UserSummaryFields } }
      next_cursor
    }
  }
  ${USER_SUMMARY}
`

export const MY_STANDING: TypedDocumentNode<
  { myRank: Omit<LeaderboardEntry, 'user'> | null; me: { credibility_score: number; predictions_settled?: number } | null },
  { period: LeaderboardPeriod }
> = gql`
  query MyStanding($period: LeaderboardPeriod!) {
    myRank(period: $period) { rank points correct settled }
    me { credibility_score }
  }
`
