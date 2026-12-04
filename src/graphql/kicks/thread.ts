import { gql, TypedDocumentNode } from '@apollo/client'
import type { Kick, Page } from '@/types/kick'
import { KICK_CARD } from './fragments'

export interface ThreadData {
  thread: { kick: Kick; ancestors: Kick[]; replies: Page<Kick> }
}

export interface ThreadVariables {
  id: string
  first?: number
  after?: string | null
}

export const THREAD: TypedDocumentNode<ThreadData, ThreadVariables> = gql`
  query Thread($id: ID!, $first: Int, $after: String) {
    thread(id: $id, first: $first, after: $after) {
      kick { ...KickCard }
      ancestors { ...KickCard }
      replies { items { ...KickCard } next_cursor }
    }
  }
  ${KICK_CARD}
`
