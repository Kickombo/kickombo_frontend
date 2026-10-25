# Security Incident: PostCSS Config Payload

_Found and removed 2026-10-25._ Related: `backend/docs/discovery/0004_security_incident_vscode_autorun_payload.md`.

## What was found

Commit "Initialized" of 2025-07-29 added an obfuscated loader to `postcss.config.mjs`:

- a `createRequire` shim at the top
- about 5,000 characters of JavaScript appended to the end of a line, behind a long run of spaces, so it doesn't show in an editor

Next.js loads `postcss.config.mjs` on every `npm run dev` and `npm run build`, so the payload ran each time either was used. It matches the PolinRider campaign: it fetches and runs remote code over a blockchain command channel and targets credentials.

## What was done

- `postcss.config.mjs` restored to the Create Next App original (`plugins: ["@tailwindcss/postcss"]`).
- The infected version was removed from git history and force-pushed. **Re-clone the repository**; don't pull.
- Live checks found no running process, command-channel connection or persistence. Credentials were rotated.

## Rules that came out of it

- Build configs are code. Review every change to `postcss.config.*`, `tailwind.config.*` and `next.config.*` in full, including the ends of long lines (`awk 'length > 400'` finds hidden tails).
- Run the security scan on a repository before the first build on a new machine or after cloning.
