# GraphQL Client: Apollo Client

_2026-10-25. Decided by Possible._

## Options compared

| | Apollo Client 4 | urql | TanStack Query + `graphql-ws` |
|---|---|---|---|
| Maturity | Most mature, very widely used | Stable, smaller community | Stable, assembled by hand |
| Subscriptions | Official `graphql-ws` link | Via an exchange | Manual |
| Normalised cache | Built in | Graphcache add-on, extra configuration | None; update each query by hand |
| Next.js App Router | Official `@apollo/client-integration-nextjs` | Works | Works |
| Size | Largest (about 40 KB gzipped) | Small | Small |

## Decision

Apollo Client 4 for all GraphQL data, including subscriptions.

The normalised cache is the deciding factor. Kickombo shows the same kick in several feeds and the same match in the score strip, the Match Hub and prediction cards. One `matchUpdated` event updates all of them, with no hand-written cache code.

- TanStack Query and `socket.io-client` were removed, so there is one cache, not two.
- The few REST calls (auth, media upload, reports) use `src/lib/api.ts`.

## Verified

2026-10-25, against the real backend: `ApolloLinkFactory` connected over WebSocket with the access token and received live `matchUpdated` events. The match landed in the cache once, as `Match:<id>`.
