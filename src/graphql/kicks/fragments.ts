import { gql } from '@apollo/client'
import { MATCH_CARD } from '../matches/fragments'

export const USER_SUMMARY = gql`
  fragment UserSummaryFields on UserSummary {
    id
    username
    display_name
    avatar_url
    verification
    is_verified
    is_premium
    credibility_score
    predictions_settled
  }
`

// Everything a kick card shows; mutations return it too, so the cache updates every copy
export const KICK_CARD = gql`
  fragment KickCard on Kick {
    id
    type
    deleted
    content
    hashtags
    match_id
    reply_to_id
    created_at
    author { ...UserSummaryFields }
    media { id kind url mime_type width height duration_ms }
    quoted_kick { id deleted content created_at author { ...UserSummaryFields } media { id kind url mime_type width height duration_ms } }
    counts { replies rekicks quotes reactions }
    reactions { like agree disagree hot_take }
    heat
    view_count
    prediction { id outcome confidence match { ...MatchCard } }
    board { formation caption team_color team { id name short_code primary_color logo_url } slots { index role x y label shirt_number } }
    viewer { reaction rekicked }
  }
  ${USER_SUMMARY}
  ${MATCH_CARD}
`
