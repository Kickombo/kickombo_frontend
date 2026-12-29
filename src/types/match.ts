// Mirrors backend/docs/frontend_guide/0006_matches_and_match_hub.md
export type MatchStatus = 'UPCOMING' | 'LIVE' | 'COMPLETED' | 'POSTPONED' | 'CANCELLED'
export type MatchEventType = 'GOAL' | 'PENALTY_GOAL' | 'OWN_GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'SUBSTITUTION'

export interface Team {
  id: string
  name: string
  short_code: string | null
  primary_color: string | null
  logo_url: string | null
}

export interface MatchEvent {
  id: string
  type: MatchEventType
  minute: number
  team_id: string | null
  player_name: string | null
  detail: string | null
}

export interface Match {
  id: string
  status: MatchStatus
  minute: number | null
  home_score: number | null
  away_score: number | null
  start_time: string
  round: string | null
  competition: { id: string; name: string; short_name: string | null }
  home_team: Team
  away_team: Team
  split: { home_win: number; draw: number; away_win: number; total: number }
  events?: MatchEvent[]
  my_prediction?: { id: string; outcome: 'HOME_WIN' | 'DRAW' | 'AWAY_WIN'; confidence: number; kick_id: string | null } | null
}
