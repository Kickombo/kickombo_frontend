# Kickombo Frontend Architecture

_Rewritten 2026-10-25 to match the code. The previous version (Next 14, TanStack Query, Socket.io) is in git history._

Kickombo is "Twitter for sports", football first. This document describes how the frontend is built today and the UX it is aiming for. Rules every contributor follows are in [rules/0001_engineering_rules.md](rules/0001_engineering_rules.md); the backend contract is in `../backend/docs/`.

## Stack

| Concern | Choice | Why / where |
|---|---|---|
| Framework | Next.js 15 (App Router), React 19 | `src/app/` |
| Styling | Tailwind CSS 4; design tokens in `@theme` (no JS config) | `src/app/globals.css`, [design 0001](design/0001_ui_design_system.md) |
| GraphQL + real time | Apollo Client 4 with `@apollo/client-integration-nextjs`, subscriptions over `graphql-ws` | `src/lib/graphql/`, [discovery 0002](discovery/0002_graphql_client_apollo.md) |
| REST (auth, uploads, reports) | `ApiClient` class over `fetch` | `src/lib/api/` |
| Client state | Zustand (auth session, persisted) | `src/stores/authStore.ts` |
| Text and languages | next-intl 4, typed catalogues | `src/i18n/`, `src/messages/` |
| Package manager | npm | |

There is one cache for server data: Apollo's normalised cache. There's no TanStack Query and no Socket.io.

## Project structure

```
src/
├── app/                      # Routes (App Router)
│   ├── layout.tsx            # <html lang>, NextIntlClientProvider, Providers, metadata from the catalogue
│   ├── page.tsx              # Landing page
│   ├── (auth)/login, register, verify-email, forgot-password
│   ├── (app)/home            # Signed-in home: feed tabs, composer, feed
│   ├── (app)/kick/[id]       # Thread: the kicks above, the kick, replies
│   └── (dashboard)/dashboard # Redirects to /home
├── components/
│   ├── badges/               # VerifiedBadge, PremiumBadge, UserBadges
│   ├── providers.tsx         # ApolloNextAppProvider
│   ├── auth/                 # AuthCard, FormField, FormError, FormNotice, SubmitButton
│   ├── shell/                # AppShell: web nav and right rail, phone header, tab bar, Kick button
│   ├── kick/                 # KickCard and its parts (media, quote, reactions, actions)
│   ├── feed/                 # FeedList, LoadMore (endless scrolling)
│   ├── composer/             # Composer, upload strip, toolbar, dialog
│   └── icons/, ui/           # Line icons from the concept, the Kick icon, Avatar, KickMark (the logo mark), Spinner
├── graphql/                  # Typed GraphQL documents: kicks/, feeds/, subscriptions/
├── hooks/                    # useFeed, useThread, useKickActions, useAttachments, usePostKick, useRequireAuth, ...
├── i18n/                     # Locale config, per-request config, typed AppConfig
├── lib/
│   ├── api/                  # ApiClient, ApiError, AuthApi, AccountApi, MediaApi, singletons
│   ├── auth/                 # TokenRefresher (one refresh at a time) and its store
│   ├── media/                # MediaProbe (size, dimensions, video length before upload)
│   ├── errors/               # AppError (code + params)
│   └── graphql/              # endpoints, ApolloLinkFactory, makeClient, cachePolicies (paged lists)
├── messages/<locale>/        # UI text: one file per area (shell, feed, kick, composer, auth, errors, ...)
├── stores/                   # Zustand stores (auth session, composer open)
└── types/                    # Shared domain types
```

`(auth)`, `(app)` and `(dashboard)` are route groups, so the URLs are `/login`, `/home`, `/kick/<id>` and so on. How screens look is in [design 0001](design/0001_ui_design_system.md).

## Data layer

**GraphQL (most features).** `ApolloLinkFactory` builds one link chain:
- queries and mutations go over HTTP to `/api/graphql`
- subscriptions go over WebSocket on the same path

Both carry `Authorization: Bearer <token>` from the auth store and the UI locale. During server rendering only the HTTP link exists. A typed document plus a hook is the pattern:

```ts
const { match } = useMatch(matchId) // MATCH query kept live by MATCH_UPDATED and MATCH_EVENT_ADDED, cached as Match:<id>
```

**REST (auth, media upload, reports).** `apiClient` and `authApi` from `@/lib/api`. Every response has the backend's single shape (`success`, `code`, `message`, `data`). Failures throw `ApiError` with the backend `code`, and network failures throw `AppError('NETWORK')`.

**Auth.** `authApi.login/register` returns `{ user, token }`, stored by `useAuthStore().login`. REST and GraphQL both read the token from the store, so there is one source.

## Text, languages and errors

All UI text lives in `src/messages/<locale>/*.json`; there are no hard-coded strings in components, and `npm run lint` fails on them.
- **Typed keys:** `useTranslations('auth')` then `t('login.title')`. Keys are type-checked against the English catalogue.
- **Choosing the locale:** the `NEXT_LOCALE` cookie if set, else the browser's `Accept-Language`, else English. Only `en` exists; a new language is a new folder with the same files, plus an entry in `src/i18n/config.ts`.
- **Errors:** throw or receive a code, never text.
  - `useErrorMessage()(error)` turns any error into a message: the code's entry in `messages/<locale>/errors.json`, else the backend's message, else a generic one.
  - Backend codes are listed in `../backend/docs/frontend_guide/0002_error_codes_and_responses.md`.
  - Client-side checks use their own codes: `new AppError('PASSWORD_TOO_SHORT', { min: 6 })`.

Reading the locale from the request makes pages render on demand rather than statically. That's the cost of following the browser's language. Locale-prefixed URLs (`/fr/...`) can make them static later, if SEO needs it.

## Real time

GraphQL subscriptions (`graphql-ws`) are the only real-time channel. Usage and close codes: `../backend/docs/frontend_guide/0001_realtime_subscriptions.md`. A `4403` close means the token is missing or invalid: sign in again. Token refresh comes with the backend refresh endpoint.

## UX direction

The UI concept (mobile home, Match Hub, profile, web home) is at https://claude.ai/artifact/AMRwuk8LiPuMRsFkRJrpt4. Principles carried over from the original plan:

- **Mobile-first**, Twitter-style feed. Tabs: For you, Following, Live.
- **Live match experience:**
  - live score strip
  - Match Hub with scoreboard, community prediction split and live thread
  - updates arrive without a reload
- **Badges:** Verified (blue check, earned) and Premium (gold star, paid) are independent and must stay distinct in colour and shape. They're in `src/components/badges/`, and the rules are in `../backend/docs/frontend_guide/0003_roles_tiers_and_badges.md`.
- **Prediction cards** with the community split and a lock at kick-off. Credibility, accuracy and rank show on profiles.
- **Analysis:** the MVP formation board (preset shapes, draggable labelled players). It grows into the full analysis tool (see `../backend/docs/mvp-implementation-guide.md`).
- **Instant feedback:** optimistic updates for reactions and predictions, and skeleton screens instead of spinners.
- **Accessible:** real buttons, links and inputs, labelled icon buttons, and colour contrast of at least 4.5:1.

## Performance targets

| Metric | Target |
|---|---|
| Largest Contentful Paint | < 2.5 s on mid-range mobile |
| Cumulative Layout Shift | < 0.1 |
| Interaction to Next Paint | < 200 ms |
| First-load JavaScript per route | < 200 KB (about 115–120 KB today) |

The whole message catalogue is sent to the browser today. When it grows, pass only the namespaces each page needs to `NextIntlClientProvider`.

## Not built yet

- Real feeds, the kick composer, the Match Hub screens and the formation board
- Token refresh and reconnect on `4403`
- Types generated from the backend schema (GraphQL Code Generator), replacing the hand-written ones
- Tests: React Testing Library for components and hooks, Playwright for the main journeys (sign up, post, predict, live match)
- Deployment and monitoring
