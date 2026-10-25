# Backend Contract and Real-time Mismatch

_2026-10-25_

## Findings

Comparing the frontend scaffold with the backend decisions of 2026-10-25:

| Topic | Frontend today | Backend decision |
|---|---|---|
| Real time | `socket.io-client` and `src/lib/socket.ts` | GraphQL subscriptions (live score, match events, live thread, notifications). The backend has no Socket.io server. |
| Data fetching | REST-only `api` helper in `src/lib/api.ts` | Hybrid: auth, media upload and reports are REST; feeds, social, matches, predictions and analysis are GraphQL at `/api/graphql` |
| Naming | `src/types/soccer.ts`, "soccer" wording | Product is Kickombo, "Twitter for sports"; football first, but the data model is multi-sport |
| Base URL | `http://localhost:5500` | Same (REST under `/api`, Swagger at `/api/docs`) |

The authoritative backend docs are `backend/docs/mvp-implementation-guide.md` (scope, API ownership table, formation board data format) and `backend/docs/frontend_guide/`.

The UI concept is at https://claude.ai/artifact/AMRwuk8LiPuMRsFkRJrpt4 (mobile home, Match Hub, profile, web home).

## Decision (2026-10-25)

Real time goes through **GraphQL subscriptions** over WebSocket (`graphql-ws` protocol), as long as that works well. The success checks and the fallback (same subscriptions, Server-Sent Events transport) are in `backend/docs/discovery/0003_realtime_graphql_subscriptions.md`.

For the frontend this means:
- The GraphQL client is Apollo Client (see [0002](0002_graphql_client_apollo.md)); `socket.io-client` is removed.
- The backend subscription transport is built; usage is in `backend/docs/frontend_guide/0001_realtime_subscriptions.md`.
