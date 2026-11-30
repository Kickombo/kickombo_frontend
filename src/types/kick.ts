// Mirrors backend/docs/frontend_guide/0005_kicks_media_and_feeds.md
import type { Board } from './board'
import type { Verification } from './membership'
import type { Match } from './match'

export type KickType = 'STANDARD' | 'PREDICTION' | 'ANALYSIS'
export type ReactionType = 'LIKE' | 'AGREE' | 'DISAGREE' | 'HOT_TAKE'
export type FeedKind = 'FOR_YOU' | 'FOLLOWING' | 'LIVE'
export type Outcome = 'HOME_WIN' | 'DRAW' | 'AWAY_WIN'

export interface UserSummary {
  __typename?: 'UserSummary'
  id: string
  username: string
  display_name: string
  avatar_url: string | null
  verification: Verification | null
  is_verified: boolean
  is_premium: boolean
  credibility_score: number
  predictions_settled: number
}

export interface KickMedia {
  id: string
  kind: 'IMAGE' | 'VIDEO'
  url: string
  mime_type: string
  width: number | null
  height: number | null
  duration_ms: number | null
}

export interface QuotedKick {
  __typename?: 'Kick'
  id: string
  deleted: boolean
  content: string | null
  created_at: string
  author: UserSummary | null
  media: KickMedia[]
}

export interface Kick extends QuotedKick {
  type: KickType
  hashtags: string[]
  match_id: string | null
  reply_to_id: string | null
  quoted_kick: QuotedKick | null
  counts: { replies: number; rekicks: number; quotes: number; reactions: number }
  reactions: { like: number; agree: number; disagree: number; hot_take: number }
  // Decided by the community: 0 none, 1 Hot take, 2 Heating up, 3 On fire
  heat: number
  // People who saw it, once per person per day
  view_count: number
  // Set on PREDICTION kicks: the author's pick and its match
  prediction: { id: string; outcome: Outcome; confidence: number; match: Match } | null
  // Set on ANALYSIS kicks: the formation board
  board: Board | null
  viewer: { reaction: ReactionType | null; rekicked: boolean } | null
}

export interface FeedItem {
  id: string
  at: string
  kick: Kick
  rekicked_by: UserSummary | null
}

export interface Page<T> {
  items: T[]
  next_cursor: string | null
}
