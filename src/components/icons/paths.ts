// Line icon paths, copied from the UI concept (docs/design/0001_ui_design_system.md)
export const ICON_PATHS = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  explore: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  matchHub: 'M3 5h18v14H3zM12 5v14M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9h3v6H3M21 9h-3v6h3',
  notifications: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
  messages: 'M4 5h16v11H8l-4 4z',
  predictions: 'M5 20V12M10 20V6M15 20v-9M20 20V9',
  banter: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  // A club crest
  teams: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6zM9 12l2 2 4-4',
  // A shirt
  players: 'M9 3l3 2 3-2 5 3-2 4-2-1v11H8V9L6 10 4 6z',
  bookmarks: 'M6 3h12v18l-6-4-6 4z',
  profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  more: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12h.01M12 12h.01M16 12h.01',
  reply: 'M4 5h16v11H8l-4 4z',
  // The one-two pass: two players and the ball going between them (Possible, 2026-11-30)
  rekick: 'M3 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 15.5C9.5 9 13 7.5 16.6 7.2M14.6 5.6l2 1.6-1.6 2M17 8.5C14.5 15 11 16.5 7.4 16.8M9.4 18.4l-2-1.6 1.6-2',
  like: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  views: 'M5 20V12M10 20V6M15 20v-9M20 20V9',
  share: 'M12 3v12M7 8l5-5 5 5M5 14v6h14v-6',
  plus: 'M12 5v14M5 12h14',
  settings: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4',
  back: 'M19 12H5M11 6l-6 6 6 6',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01',
  board: 'M3 5h18v14H3zM12 5v14M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  poll: 'M4 6h10M4 12h16M4 18h7',
  pdf: 'M7 3h7l5 5v13H7zM14 3v5h5',
  match: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7l4 3-1.5 4.5h-5L8 10z',
  emoji: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 14a4 4 0 0 0 6 0M9 9.5h.01M15 9.5h.01',
  schedule: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  send: 'M5 12h14M13 6l6 6-6 6',
  agree: 'M5 12l5 5 9-10',
  disagree: 'M6 6l12 12M18 6L6 18',
  hotTake: 'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z',
  close: 'M6 6l12 12M18 6L6 18',
} as const

export type IconName = keyof typeof ICON_PATHS
