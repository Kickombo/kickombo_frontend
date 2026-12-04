# Design Rebuild

_2026-11-29._ Rebuild the frontend to the UI concept ([design 0001](../design/0001_ui_design_system.md)) and connect it to the real backend (kicks, media, engagement, follows, feeds: `../backend/docs/frontend_guide/0005_kicks_media_and_feeds.md`). Backend plan: `../backend/docs/execution_plan/0003_kicks_media_social_feeds.md`, group 6.

## Decisions

| # | Decision |
|---|---|
| F1 | Tokens move to Tailwind 4 `@theme` in `globals.css`; the old `soccer-*` colours, component classes and `tailwind.config.ts` are gone. Done 2026-11-29 |
| F2 | Verified badge follows the concept: accent circle, black tick (was blue). Premium stays a gold star. **Decided by Possible 2026-11-29** |
| F3 | Out-of-MVP navigation shows as disabled "Soon" items where the concept's layout has them; pages that don't exist yet are never linked. **Decided by Possible 2026-11-29** |
| F4 | The signed-in home is `/home` (the concept's "Home"); `/dashboard` redirects there |
| F5 | Agree / Disagree / Hot take pills show on every kick; the heart in the action row is Like. One reaction per person. Hot-take status is community-driven (backend plan 0003, K12). **Decided by Possible 2026-11-29** |

## Tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 6A | This plan and design 0001 | Done |
| 2 | 6A | Tokens and fonts: `@theme` colours, Figtree and Barlow Condensed, dark base | Done |
| 3 | 6A | App shell: web left nav and right rail frame, phone header, bottom tab bar and floating Kick button; icons from the concept; `/home` with the feed tabs; `/dashboard` redirects there | Done; checked in the browser at desktop, mid and phone widths against the concept |
| 4 | 6B | Kick card (text, media, quote, rekicked-by, deleted placeholder, actions, reactions) | Done; verified in the browser |
| 5 | 6B | Home feed at `/home` with For you / Following / Live tabs and infinite scroll; composer with photo and video upload | Done; verified in the browser (posted a kick with a photo, reacted, rekicked) |
| 6 | 6B | Thread page with replies and reply box | Done; verified in the browser (replied, deleted the original: placeholder kept the reply in place) |
| 7 | 6B | Restyle landing, sign-in, sign-up, verify-email and forgot-password to the concept (no board covers them, so they follow its design language); old dashboard parts, sample kicks, legacy classes and the Tailwind JS config removed (F1) | Done; checked in the browser |
| 8 | Matches | Match Hub `/match/[id]` (concept board: Mobile live Match Hub): scoreboard with scorers, tabs, fans' split, live thread with its own box, all kept live by subscriptions | Done; checked in the browser with the demo match |
| 9 | Matches | "Live now" card in the web right rail, live score strip on phones, `/matches` (Live / Upcoming / Results), Match Hub on in the nav | Done; checked in the browser |
| 10 | Predictions | Pick buttons on the Match Hub (share as a kick, take back), prediction card in kicks (concept: Web home feed, kick 2), credibility on prediction kicks, "Predict & climb" rail card, `/leaderboard` (This week / Season), Predictions on in the nav | Done; checked in the browser on seed data |
