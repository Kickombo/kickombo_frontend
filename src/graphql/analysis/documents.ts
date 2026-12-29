import { gql, TypedDocumentNode } from '@apollo/client'
import type { FormationPreset, FormationSlot } from '@/types/board'
import type { Kick } from '@/types/kick'
import { KICK_CARD } from '../kicks/fragments'

// Contract: backend/docs/frontend_guide/0009_formation_board.md
export const FORMATION_PRESETS: TypedDocumentNode<{ formationPresets: FormationPreset[] }, Record<string, never>> = gql`
  query FormationPresets { formationPresets { formation slots { index role x y } } }
`

export interface FormationInput {
  formation: string
  slots: FormationSlot[]
  team_id?: string | null
  caption?: string | null
}

export const POST_FORMATION: TypedDocumentNode<{ postFormation: Kick }, { content?: string; match_id?: string | null; board: FormationInput }> = gql`
  mutation PostFormation($content: String, $match_id: ID, $board: FormationInput!) {
    postFormation(content: $content, match_id: $match_id, board: $board) { ...KickCard }
  }
  ${KICK_CARD}
`
