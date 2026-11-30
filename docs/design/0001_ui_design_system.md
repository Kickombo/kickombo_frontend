# UI Design System

_2026-11-29._ Taken from the UI concept, the source of truth for how Kickombo looks: https://claude.ai/artifact/AMRwuk8LiPuMRsFkRJrpt4 (boards: Web home feed, Mobile home feed, Mobile live Match Hub, Mobile profile). **Read the concept before building or changing a screen**, and say which board a screen follows. If this document and the concept disagree, the concept wins; fix this document.

## Look

Dark, X-like, football-first: pure black ground, light text, hairline dividers, one bright green accent, red only for "live". Rounded pills and cards, line icons (no emoji), numbers and scores in a condensed sports face.

## Colours

Tokens live in `src/app/globals.css` (`@theme`): `bg-ink`, `text-fg`, `border-line`, `text-accent` and so on. Use the token, never the hex. Fonts: `font-sans` (Figtree, the default) and `font-display` (Barlow Condensed).

| Token | Hex | Use |
|---|---|---|
| `ink` | `#000000` | Page background, bottom bar |
| `surface` | `#0B0D0F` | Score cards, scoreboard |
| `raised` | `#16181C` | Inputs, chips, pill buttons, prediction bars |
| `line` | `#2F3336` | Every divider and border |
| `line-strong` | `#536471` | Outlined secondary buttons, dashed "add" chips |
| `fg` | `#E7E9EA` | Main text; also the light "Follow" button fill |
| `fg-soft` | `#C4C8CC` | Longer secondary copy (bios, card descriptions) |
| `muted` | `#8B9096` | Handles, times, counts, inactive tabs |
| `accent` | `#2EE07F` | Active tab bar, primary buttons, links, verified check, credibility, "your pick". Switchable later (the concept offers `#1D9BF0`, `#FFB547`, `#C9F31D`) |
| `accent-hover` | `#7CF0B0` | Link hover |
| `accent-deep` | `#12291D` / `#1E5A3C` | Selected prediction option fill |
| `live` | `#F4212E` | Live dot on the Live tab |
| `live-strong` | `#C81E2A` | "LIVE" / "2 LIVE" badges (white text) |
| `live-text` | `#FF6B74` | Live minute on score cards; losses |
| `amber` | `#FFB547` | PREDICTION label, foul markers, goalkeeper on the board |
| `info` | `#8FB8FF` | ANALYSIS label |
| `hot` | `#FF8A3D` | Hot take flame |
| `pitch` | `#0E3B27` | Formation board and profile banner pitch |
| `premium` | `#F5A524` | Premium star |

Text on the accent is black. Badge rule: **verified** is an accent-filled circle with a black tick; **premium** is a gold star (`#F5A524`). Different colour and shape.

## Type

| Role | Face | Size / weight |
|---|---|---|
| Body | Figtree | 15px / 400, line height 1.35 |
| Names | Figtree | 15px / 700 |
| Handles, times, meta | Figtree | 13–15px / 400, `muted` |
| Section titles (right rail) | Figtree | 20px / 800 |
| Nav items (web) | Figtree | 20px; 800 when active, 400 otherwise |
| Composer input | Figtree | 21px / 400 |
| Wordmark "Kickombo" | Barlow Condensed | 26px / 800 |
| Scores, minutes, credibility numbers, player numbers | Barlow Condensed | 17–52px / 700–800 |

## Shapes and spacing

- Kick rows: 14px vertical, 16px horizontal padding; 12px gap between avatar and body; a `line` divider below.
- Avatars: 42px web, 40px mobile feed, 36px live thread; initials on a colour when there is no photo.
- Cards inside kicks (media, prediction, board): 16px radius, `line` border.
- Pills: full radius. Primary: accent fill, black 800 text. Secondary: `line-strong` outline. Chips: `raised` fill with `line` border.
- Tabs: text centred; the active one is `fg` 700 with a 4px accent bar (50–56px wide) underneath; inactive ones are `muted`.
- Touch targets at least 44px.

## Icons

**Kick button (2026-11-30, Possible):** our own volley player (`KickIcon`), not the concept's plus: it swings on hover, keyboard focus or press, never on a loop, and stays still for people who ask for less motion. **Rekick** keeps the concept's two arrows (a one-two pass icon was tried and turned down) and turns once when you rekick. The other action icons stay as in the concept until better sports icons are drawn.

Line icons, 1.8 stroke (2.4 when the nav item is active), round caps and joins, `currentColor`. The paths are in `src/components/icons/paths.ts`, copied from the concept: home, explore, match hub, teams, players, notifications, messages, predictions, banter (the concept's spaces), bookmarks, profile, more, reply, rekick, like, views, share, bookmark, plus, settings, back, image, board, poll, PDF, match, emoji, schedule, search, send.

## Layout

**Web (wide screens):** three columns, `max-width` 1280px, centred.
- **Left nav** (240–275px): logo mark (the volley player on accent; it replaced the concept's "K" on 2026-11-30) + wordmark, nav items (icon + label, badges for LIVE and unread counts), a full-width accent "Kick" button, the signed-in account at the bottom.
- **Main** (up to 600px): `line` borders left and right; feed tabs (For you / Following / Live now), composer, "Show N new Kicks" bar, kick rows.
- **Right rail** (320–390px): search, Live now, Predict & climb, Trending, Who to follow.

**Phone:** one column.
- Header: your avatar, the logo mark centred, feed settings.
- Feed tabs, then a strip of live score cards.
- Floating accent "+" button (58px) bottom right to write a kick.
- Bottom tab bar (74px): Home, Explore, Match Hub, Notifications, Profile; a small accent dot for news.

The right rail goes away below 1024px; the left nav collapses to the phone layout below 768px.

## Kick card

Header: name (700), verified check, `@handle · time` (`muted`), optional type label (ANALYSIS `info`, PREDICTION `amber`, 12px 700 black text), optional "Credibility 88" at the right. Above the header, "X Rekicked" with the rekick icon when it is a rekick. Then text, then one of: media, formation board, prediction card, quoted kick. Then the action row: reply, rekick, like, views, share, each icon with a `muted` count. Hot takes show Agree / Disagree / Hot take pills with counts; the one you chose has an accent border.

## What the MVP leaves out (shown as "coming soon" or not shown)

Messages, Banter (the concept's Spaces, renamed 2026-11-30), Teams and Players (added to the nav 2026-11-30), Bookmarks, view counts, Trending, Who to follow, scheduled kicks, PDF reports, and the Match Hub's Stats / Lineups / H2H tabs are in the concept but out of the MVP (backend `mvp-implementation-guide.md`). Navigation keeps their place only where the concept's layout needs it, marked "Soon"; nothing links to a page that doesn't exist.
