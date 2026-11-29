# Kickombo frontend

Twitter for sports (football first). Next.js 15 (App Router), React 19, Tailwind CSS 4, Zustand, Apollo Client 4 (GraphQL and subscriptions), next-intl (typed, locale-ready UI text). The backend lives in `../backend` and has its own docs and rules.

## Rules (must follow)

- [docs/rules/0001_engineering_rules.md](docs/rules/0001_engineering_rules.md): SOLID (with what that means in React), short single-responsibility files, never silently drop data, no AI attribution in commits or PRs, the backend is the contract, npm only, no hard-coded UI text, build configs reviewed in full.
- [docs/rules/0002_documentation_conventions.md](docs/rules/0002_documentation_conventions.md): where docs go, and `[NNNN]_[name].md` naming.

## Key docs

- Architecture and UX: `docs/frontend-architecture.md`
- Plans: `docs/execution_plan/`; discoveries: `docs/discovery/`
- Backend contract: `../backend/docs/mvp-implementation-guide.md` (API ownership table) and `../backend/docs/frontend_guide/`
- UI concept: https://claude.ai/artifact/AMRwuk8LiPuMRsFkRJrpt4

## Commands

- First time: check the build configs (README step 1), `npm install`, `cp .env.example .env.local`, start the backend, `npm run dev`
- After every pull: `npm install` if `package.json` changed
- Before pushing: `npm run typecheck && npm run lint && npm run build`

Dev server at http://localhost:3000; backend expected at http://localhost:5500. Details: README.md.

## PACE

Current: `phase`
