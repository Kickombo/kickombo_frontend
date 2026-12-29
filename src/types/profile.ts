// Mirrors backend/docs/frontend_guide/0008_profiles.md
import type { Verification } from './membership'
import type { Team } from './match'

export interface Profile {
  id: string
  username: string
  display_name: string
  bio: string | null
  location: string | null
  website: string | null
  avatar_url: string | null
  cover_url: string | null
  joined_at: string
  verification: Verification | null
  is_verified: boolean
  is_premium: boolean
  favourite_teams: Team[]
  followers_count: number
  following_count: number
  followed_by_viewer: boolean | null
  blocked_by_viewer: boolean | null
  muted_by_viewer: boolean | null
  is_me: boolean
  prediction_stats: {
    credibility_score: number
    is_new: boolean
    accuracy: number | null
    season_rank: number | null
  }
}

export type ProfileTab = 'KICKS' | 'ANALYSIS' | 'PREDICTIONS' | 'MEDIA'
