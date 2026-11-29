# Apollo Client Setup

_2026-10-25_

| # | Task | Status |
|---|---|---|
| 1 | Install `@apollo/client` 4, `@apollo/client-integration-nextjs`, `graphql`, `graphql-ws`; remove TanStack Query and `socket.io-client` | Done |
| 2 | `src/lib/graphql/`: endpoints, `ApolloLinkFactory` (HTTP + WebSocket split, bearer token on both), `makeClient` | Done |
| 3 | `ApolloNextAppProvider` in `src/components/providers.tsx` | Done |
| 4 | First subscription `MATCH_UPDATED` and `useLiveMatch(matchId)` hook | Done, verified against the backend |
| 5 | One token source: REST (`ApiClient`) and Apollo both read the Zustand auth store | Done |
| 6 | Refresh the token and reconnect when the socket closes with 4403 (needs the backend refresh endpoint) | Done: `TokenRefresher` (one refresh at a time, renewed a minute before expiry) feeds REST, Apollo HTTP and WebSocket connection params; REST retries once after a 401; after a 4403 close the socket refreshes, then reconnects, and stops once signed out. Checked against the live backend with the same graphql-ws options |
| 7 | Generate TypeScript types from the backend schema (GraphQL Code Generator) instead of hand-written types | To do |
| 8 | next-intl with typed, locale-ready catalogues; all UI text moved out of components; errors shown by code (`useErrorMessage`) | Done |
| 9 | Login and register call the real backend (`AuthApi`) instead of mocks; fixed links to `/login` and `/register` | Done, verified against the backend |
| 10 | Tailwind 4: `@import "tailwindcss"` plus `@config`, so the custom classes and `soccer-*` colours compile again | Done |
| 11 | ESLint rule against hard-coded UI text | Done |
