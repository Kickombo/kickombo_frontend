# Kickombo Frontend

Twitter for sports. Next.js 15 (App Router), React 19, Tailwind CSS 4, Apollo Client 4, next-intl. Uses **npm**.

Read [CLAUDE.md](CLAUDE.md) and [docs/rules/](docs/rules) before contributing. How it's built: [docs/frontend-architecture.md](docs/frontend-architecture.md).

## First time

1. **Check the build configs before the first build.** `postcss.config.mjs`, `tailwind.config.ts` and `next.config.ts` run as code on every `npm run dev` and `npm run build`, and this repo once carried a hidden payload in one of them (see [docs/discovery/0003](docs/discovery/0003_security_incident_postcss_payload.md)). This command must print nothing:
   ```bash
   awk 'length($0) > 400 { print FILENAME ": line " FNR " is suspiciously long" }' postcss.config.mjs tailwind.config.ts next.config.ts
   ```
2. `npm install`
3. `cp .env.example .env.local`. The defaults point at a backend on `http://localhost:5500`.
4. **Start the backend** (see `../backend/README.md`). Pages render without it, but signing in, the feed and live updates need it.
5. `npm run dev`, then open http://localhost:3000.

Sign in with a seeded backend user, for example `adapredicts@kickombo.com` / `user123` (all of them are in `../backend/src/prisma/seed/UserSeeder.ts`).

## After every pull

```bash
npm install    # if package.json changed
```

If the backend changed too, run `npm run db:update` there (see `../backend/README.md`).

## Before pushing

```bash
npm run typecheck && npm run lint && npm run build
```

`npm run lint` includes the rule against hard-coded UI text: put text in `src/messages/<locale>/` and use `useTranslations()`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:3000 |
| `npm run typecheck` | TypeScript check, including translation keys |
| `npm run lint` | ESLint, including the no-hard-coded-text rule |
| `npm run build` / `npm start` | Production build / serve it |

## Environment

| Variable | Default | Meaning |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:5500` | Backend base URL (REST under `/api`, GraphQL at `/api/graphql`) |
| `NEXT_PUBLIC_WS_URL` | API URL with `ws://` + `/api/graphql` | GraphQL subscriptions (WebSocket) |

Both are shipped to the browser, so never put secrets in them.
