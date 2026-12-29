import { gql, TypedDocumentNode } from '@apollo/client'
import type { FeedItem, FeedKind, Page } from '@/types/kick'
import { KICK_CARD, USER_SUMMARY } from '../kicks/fragments'

export interface FeedData {
  feed: Page<FeedItem>
}

export interface FeedVariables {
  kind: FeedKind
  first?: number
  after?: string | null
}

export const FEED: TypedDocumentNode<FeedData, FeedVariables> = gql`
  query Feed($kind: FeedKind!, $first: Int, $after: String) {
    feed(kind: $kind, first: $first, after: $after) {
      items { id at kick { ...KickCard } rekicked_by { ...UserSummaryFields } }
      next_cursor
    }
  }
  ${KICK_CARD}
  ${USER_SUMMARY}
`
