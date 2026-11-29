import type { IconName } from '@/components/icons/paths'

export interface NavItem {
  key: 'home' | 'explore' | 'matchHub' | 'teams' | 'players' | 'notifications' | 'messages' | 'predictions' | 'banter' | 'bookmarks' | 'profile' | 'more'
  icon: IconName
  // null: not built yet, shown as "Soon" and links nowhere (decision F3)
  href: string | null
}

// Order and items follow the concept's web nav, with Teams and Players added and Spaces renamed Banter (Possible, 2026-11-30); the phone bar shows MOBILE_TABS
export const NAV_ITEMS: NavItem[] = [
  { key: 'home', icon: 'home', href: '/home' },
  { key: 'explore', icon: 'explore', href: null },
  { key: 'matchHub', icon: 'matchHub', href: '/matches' },
  { key: 'teams', icon: 'teams', href: null },
  { key: 'players', icon: 'players', href: null },
  { key: 'notifications', icon: 'notifications', href: '/notifications' },
  { key: 'messages', icon: 'messages', href: null },
  { key: 'predictions', icon: 'predictions', href: '/leaderboard' },
  { key: 'banter', icon: 'banter', href: null },
  { key: 'bookmarks', icon: 'bookmarks', href: null },
  // Filled in with the signed-in username by navHref
  { key: 'profile', icon: 'profile', href: '/u/' },
  { key: 'more', icon: 'more', href: null },
]

export const MOBILE_TABS: NavItem['key'][] = ['home', 'explore', 'matchHub', 'notifications', 'profile']

/** The link for a nav item; the profile item opens your own profile */
export const navHref = (item: NavItem, username?: string): string | null =>
  item.key === 'profile' ? (username ? `/u/${username}` : null) : item.href
