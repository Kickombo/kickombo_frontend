import { gql } from '@apollo/client'

export const MATCH_CARD = gql`
  fragment MatchCard on Match {
    id
    status
    minute
    home_score
    away_score
    start_time
    round
    competition { id name short_name }
    home_team { id name short_code primary_color logo_url }
    away_team { id name short_code primary_color logo_url }
    split { home_win draw away_win total }
  }
`

export const MATCH_EVENT = gql`
  fragment MatchEventFields on MatchEvent {
    id
    type
    minute
    team_id
    player_name
    detail
  }
`
