import type { Outcome } from '@/types/kick'
import type { Match } from '@/types/match'

// The share of the fans' vote for each outcome, in whole percent
export const shareOf = (match: Match, outcome: Outcome) => {
  const { home_win, draw, away_win, total } = match.split
  if (!total) return 0
  const n = outcome === 'HOME_WIN' ? home_win : outcome === 'DRAW' ? draw : away_win
  return Math.round((n * 100) / total)
}

// Picks close at kick-off (the server enforces it too)
export const isOpen = (match: Match) => match.status === 'UPCOMING' && new Date(match.start_time).getTime() > Date.now()

export const OUTCOMES: Outcome[] = ['HOME_WIN', 'DRAW', 'AWAY_WIN']
