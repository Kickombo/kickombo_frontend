import type { Membership } from './membership'

export interface Team {
  id: string
  name: string
  logo_url?: string
  external_id?: string
  created_at: string
  updated_at: string
}

export interface Match {
  id: string
  external_id?: string
  home_team_id: string
  home_team: Team
  away_team_id: string
  away_team: Team
  start_time: string
  status: 'UPCOMING' | 'LIVE' | 'COMPLETED' | 'CANCELLED'
  home_score?: number
  away_score?: number
  created_at: string
  updated_at: string
}

export interface Kick {
  id: string
  content: string
  author_id: string
  author: User
  media_urls: string[]
  hashtags: string[]
  created_at: string
  updated_at: string
  rekicks: Rekick[]
  is_prediction: boolean
  match_id?: string
  match?: Match
}

export interface Rekick {
  id: string
  kick_id: string
  kick: Kick
  user_id: string
  user: User
  comment?: string
  created_at: string
  updated_at: string
}

export interface Prediction {
  id: string
  user_id: string
  user: User
  match_id: string
  match: Match
  outcome: 'HOME_WIN' | 'AWAY_WIN' | 'DRAW'
  confidence: number
  is_correct?: boolean
  created_at: string
  updated_at: string
}

export interface User extends Membership {
  id: string
  email: string
  phone?: string
  username: string
  credibility_score: number
  created_at: string
  updated_at: string
  profile?: Profile
  favorite_teams?: TeamUser[]
}

export interface Profile {
  id: string
  user_id: string
  bio?: string
  avatar_url?: string
  cover_url?: string
  created_at: string
  updated_at: string
}

export interface TeamUser {
  team_id: string
  team: Team
  user_id: string
  user: User
  created_at: string
}

export interface VerificationCode {
  id: string
  code: string
  user_id: string
  type: 'EMAIL' | 'PASSWORD' | 'PHONE'
  expires_at: string
  created_at: string
  is_used: boolean
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  email: string
  username: string
  password: string
  confirmPassword: string
}

export interface CreateKickForm {
  content: string
  media_urls?: string[]
  hashtags?: string[]
  match_id?: string
  is_prediction?: boolean
}

export interface CreatePredictionForm {
  match_id: string
  outcome: 'HOME_WIN' | 'AWAY_WIN' | 'DRAW'
  confidence: number
}

// Real-time event types
export interface MatchUpdateEvent {
  matchId: string
  homeScore?: number
  awayScore?: number
  status: 'UPCOMING' | 'LIVE' | 'COMPLETED' | 'CANCELLED'
  timestamp: string
}

export interface NewKickEvent {
  kick: Kick
  timestamp: string
}

export interface NewPredictionEvent {
  prediction: Prediction
  timestamp: string
} 