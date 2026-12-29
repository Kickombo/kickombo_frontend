import type { TypePolicies } from '@apollo/client'

interface PageShape {
  items: unknown[]
  next_cursor: string | null
}

// A cursor page appends to what's cached; a first page (no `after`) replaces it, so a refetch starts fresh
const appendPages = (existing: PageShape | undefined, incoming: PageShape, after: unknown): PageShape =>
  after && existing ? { ...incoming, items: [...existing.items, ...incoming.items] } : incoming

export const typePolicies: TypePolicies = {
  Query: {
    fields: {
      feed: { keyArgs: ['kind'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      userKicks: { keyArgs: ['user_id', 'tab'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      notifications: { keyArgs: ['filter'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      userPredictions: { keyArgs: ['user_id'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      followers: { keyArgs: ['user_id'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      following: { keyArgs: ['user_id'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      matchThread: { keyArgs: ['match_id'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      leaderboard: { keyArgs: ['period'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      matches: { keyArgs: ['status', 'competition_id', 'team_id'], merge: (existing, incoming, { args }) => appendPages(existing, incoming, args?.after) },
      thread: {
        keyArgs: ['id'],
        merge: (existing, incoming, { args }) =>
          args?.after && existing ? { ...incoming, replies: appendPages(existing.replies, incoming.replies, args.after) } : incoming,
      },
    },
  },
  // Kicks are cached once by id: a reaction anywhere updates every place the kick shows
  Kick: { keyFields: ['id'] },
  UserSummary: { keyFields: ['id'] },
  // A live update for a match replaces its cached copy everywhere it shows (score strip, rail, Match Hub)
  Match: { keyFields: ['id'] },
  // An edit returns the whole profile, which replaces the cached one everywhere it shows
  Profile: { keyFields: ['id'] },
  Team: { keyFields: ['id'] },
  MatchEvent: { keyFields: ['id'] },
  // Nested objects without ids: take the newest whole
  KickCounts: { merge: true },
  ReactionCounts: { merge: true },
  KickViewerState: { merge: true },
}
