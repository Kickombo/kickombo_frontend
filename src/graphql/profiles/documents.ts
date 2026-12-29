import { gql, TypedDocumentNode } from '@apollo/client'
import type { FeedItem, Page, UserSummary } from '@/types/kick'
import type { Match, Team } from '@/types/match'
import type { Profile } from '@/types/profile'
import { KICK_CARD, USER_SUMMARY } from '../kicks/fragments'
import { MATCH_CARD } from '../matches/fragments'

// Contract: backend/docs/frontend_guide/0008_profiles.md
const PROFILE_FIELDS = gql`
  fragment ProfileFields on Profile {
    id username display_name bio location website avatar_url cover_url joined_at
    verification is_verified is_premium
    favourite_teams { id name short_code primary_color logo_url }
    followers_count following_count followed_by_viewer blocked_by_viewer muted_by_viewer is_me
    prediction_stats { credibility_score is_new accuracy season_rank }
  }
`

export const PROFILE: TypedDocumentNode<{ profile: Profile | null }, { username: string }> = gql`
  query Profile($username: String!) { profile(username: $username) { ...ProfileFields } }
  ${PROFILE_FIELDS}
`

export const UPDATE_PROFILE: TypedDocumentNode<{ updateProfile: Profile }, { input: Partial<Pick<Profile, 'display_name' | 'bio' | 'location' | 'website'>> }> = gql`
  mutation UpdateProfile($input: ProfileInput!) { updateProfile(input: $input) { ...ProfileFields } }
  ${PROFILE_FIELDS}
`

export const SET_AVATAR: TypedDocumentNode<{ setAvatar: Profile }, { media_id: string }> = gql`
  mutation SetAvatar($media_id: ID!) { setAvatar(media_id: $media_id) { ...ProfileFields } }
  ${PROFILE_FIELDS}
`

export const SET_COVER: TypedDocumentNode<{ setCover: Profile }, { media_id: string }> = gql`
  mutation SetCover($media_id: ID!) { setCover(media_id: $media_id) { ...ProfileFields } }
  ${PROFILE_FIELDS}
`

export const SET_FAVOURITE_TEAMS: TypedDocumentNode<{ setFavouriteTeams: Profile }, { team_ids: string[] }> = gql`
  mutation SetFavouriteTeams($team_ids: [ID!]!) { setFavouriteTeams(team_ids: $team_ids) { ...ProfileFields } }
  ${PROFILE_FIELDS}
`

export const SEARCH_TEAMS: TypedDocumentNode<{ searchTeams: Team[] }, { query: string }> = gql`
  query SearchTeams($query: String!) { searchTeams(query: $query, first: 8) { id name short_code primary_color logo_url } }
`

export const USER_KICKS: TypedDocumentNode<{ userKicks: Page<FeedItem> }, { user_id: string; tab: string; after?: string | null }> = gql`
  query UserKicks($user_id: ID!, $tab: ProfileTab, $after: String) {
    userKicks(user_id: $user_id, tab: $tab, first: 20, after: $after) {
      items { id at kick { ...KickCard } rekicked_by { ...UserSummaryFields } }
      next_cursor
    }
  }
  ${KICK_CARD}
  ${USER_SUMMARY}
`

export interface UserPrediction {
  id: string
  outcome: 'HOME_WIN' | 'DRAW' | 'AWAY_WIN'
  is_correct: boolean | null
  points: number | null
  match: Match
}

export const USER_PREDICTIONS: TypedDocumentNode<{ userPredictions: Page<UserPrediction> }, { user_id: string; after?: string | null }> = gql`
  query UserPredictions($user_id: ID!, $after: String) {
    userPredictions(user_id: $user_id, first: 20, after: $after) {
      items { id outcome is_correct points match { ...MatchCard } }
      next_cursor
    }
  }
  ${MATCH_CARD}
`

export interface FollowItem {
  user: UserSummary
  followed_at: string
  followed_by_viewer: boolean | null
}

export const FOLLOW_LIST: TypedDocumentNode<
  { followers?: Page<FollowItem>; following?: Page<FollowItem> },
  { user_id: string; after?: string | null }
> = gql`
  query Followers($user_id: ID!, $after: String) {
    followers(user_id: $user_id, first: 30, after: $after) { items { user { ...UserSummaryFields } followed_at followed_by_viewer } next_cursor }
  }
  ${USER_SUMMARY}
`

export const FOLLOWING_LIST: typeof FOLLOW_LIST = gql`
  query Following($user_id: ID!, $after: String) {
    following(user_id: $user_id, first: 30, after: $after) { items { user { ...UserSummaryFields } followed_at followed_by_viewer } next_cursor }
  }
  ${USER_SUMMARY}
`

export const FOLLOW: TypedDocumentNode<{ follow: boolean }, { user_id: string }> = gql`
  mutation Follow($user_id: ID!) { follow(user_id: $user_id) }
`

export const UNFOLLOW: TypedDocumentNode<{ unfollow: boolean }, { user_id: string }> = gql`
  mutation Unfollow($user_id: ID!) { unfollow(user_id: $user_id) }
`
