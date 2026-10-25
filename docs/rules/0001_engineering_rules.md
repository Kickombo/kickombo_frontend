# Engineering Rules (Frontend)

These rules apply to everyone working on the Kickombo frontend, people and AI assistants alike. The backend has its own copy in `backend/docs/rules/`; the shared rules (1–4) are identical. If a rule blocks you, raise it with Possible; don't work around it.

## 1. Code structure: object-oriented and SOLID

All code follows SOLID. In a React codebase that means:

| Principle | What it means here |
|---|---|
| **S**ingle responsibility | A component renders one thing. Data fetching and business logic live in hooks or services, not in JSX. |
| **O**pen/closed | Extend by composition (a new kick-type renderer, a new board tool) rather than a growing `switch` inside one component. |
| **L**iskov substitution | Variants of a component accept the same props contract, so one can stand in for another. |
| **I**nterface segregation | Small, focused prop types and hooks. Don't pass a whole object when a component needs two fields. |
| **D**ependency inversion | Components depend on hooks and services, not on `fetch` or socket details. Services (API client, real-time client) are classes, provided through context so they can be swapped in tests. |

Non-UI logic (API clients, real-time connections, formatters, validators) is written as classes, like `SocketService` in `src/lib/socket.ts`.

## 2. Short files, one responsibility each

- Each file has one responsibility. Split a file before it grows long: a few hundred lines at most.
- When replacing a long legacy file, the replacement is several small files, not one big one.

## 3. Never silently leave data out

Dropping fields, records or columns that a task didn't explicitly say to exclude is the product owner's decision: offer it as a choice first. On the frontend this includes not rendering fields the API returns and the design calls for, and trimming form payloads.

## 4. Commits and pull requests

- No AI attribution lines (`Co-Authored-By: Claude` or similar) in commit messages or PR descriptions.
- One logical change per commit.

## 5. The backend is the contract

- Use the backend as documented in `backend/docs/`. API ownership (which features are GraphQL and which are REST) is the "API ownership" table in `backend/docs/mvp-implementation-guide.md`; guides for frontend developers are in `backend/docs/frontend_guide/`.
- Don't invent endpoints or fields. If you need one, ask the backend side, and it gets documented there first.
- GraphQL (including real-time subscriptions) goes through Apollo Client (`src/lib/graphql/`); REST goes through `src/lib/api.ts`. Don't add another data-fetching or socket library (see [discovery 0002](../discovery/0002_graphql_client_apollo.md)).

## 6. Package manager

npm only. Commit `package-lock.json`; never add a `yarn.lock` or `pnpm-lock.yaml`.

## 7. Secrets

Only non-secret values go in `NEXT_PUBLIC_*` variables, because they are shipped to the browser. `.env*` files are never committed, except `.env.example` with placeholders.

## 8. Repository hygiene

- Never commit `.vscode/` or any editor task that runs on folder open (backend discovery 0004).
- Build configs (`postcss.config.*`, `tailwind.config.*`, `next.config.*`) run as code on every build. Read every change to them in full, including the ends of long lines (see [discovery 0003](../discovery/0003_security_incident_postcss_payload.md)).
- Read `git status` before every commit; never commit blindly with `git add .`.
- A file whose content doesn't match its extension is hostile until checked: don't open, run or "fix" it, report it.

## 9. UI text and errors: no hard-coded text

- Every piece of UI text lives in `src/messages/<locale>/*.json` and is read with `useTranslations()` / `getTranslations()`. English is the source; keys are type-checked against it. A new language is a new folder with the same files.
- Errors carry a code, never text: backend errors arrive as `ApiError(code)`, client checks throw `new AppError('CODE', params)`, and `useErrorMessage()` turns either into text from `errors.json`.
- `npm run lint` rejects text in JSX, in `placeholder`/`title`/`alt`/`aria-label`/`label` attributes, in `set…Error()` calls and in thrown errors. `console` calls are rejected too.
- User-generated or placeholder content is data, not UI text: it goes in `src/mocks/` (or comes from the API).

## 10. Documentation

Plans, discoveries and rules go in `docs/` following [0002_documentation_conventions.md](0002_documentation_conventions.md).
