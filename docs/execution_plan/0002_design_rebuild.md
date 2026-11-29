# Design Rebuild

_2026-11-29._ Rebuild the frontend to the UI concept ([design 0001](../design/0001_ui_design_system.md)) and connect it to the real backend (kicks, media, engagement, follows, feeds: `../backend/docs/frontend_guide/0005_kicks_media_and_feeds.md`). Backend plan: `../backend/docs/execution_plan/0003_kicks_media_social_feeds.md`, group 6.

## Decisions (recommended, for review)

| # | Decision |
|---|---|
| F1 | Tokens move to Tailwind 4 `@theme` in `globals.css`; the old `soccer-*` colours and component classes go once nothing uses them |
| F2 | Verified badge follows the concept: accent circle, black tick (was blue). Premium stays a gold star |
| F3 | Out-of-MVP navigation (Explore, Messages, Spaces, Bookmarks, Predictions, More) shows as disabled "Soon" items where the concept's layout has them; pages that don't exist yet are never linked |
| F4 | The signed-in home is `/home` (the concept's "Home"); `/dashboard` redirects there |

## Tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 6A | This plan and design 0001 | Done |
| 2 | 6A | Tokens and fonts: `@theme` colours, Figtree and Barlow Condensed, dark base | Done |
| 3 | 6A | App shell: web left nav and right rail frame, phone header, bottom tab bar and floating Kick button; icons from the concept; `/home` with the feed tabs; `/dashboard` redirects there | Done; checked in the browser at desktop, mid and phone widths against the concept |
| 4 | 6B | Kick card (text, media, quote, rekicked-by, deleted placeholder, actions, reactions) | To do |
| 5 | 6B | Home feed at `/home` with For you / Following / Live tabs and infinite scroll; composer with photo and video upload | To do |
| 6 | 6B | Thread page with replies and reply box | To do |
| 7 | 6B | Restyle landing, sign-in, sign-up, verify-email and forgot-password to the concept | To do |
