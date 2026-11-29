# Documentation Conventions (Frontend)

Same conventions as the backend (`backend/docs/rules/0002_documentation_conventions.md`).

## Where documents go

| Folder | What goes there |
|---|---|
| `docs/rules/` | Rules the team must follow |
| `docs/execution_plan/` | Plans for frontend work: scope, tasks, order, status |
| `docs/discovery/` | Things learnt along the way: findings, decisions and why, pitfalls and fixes |
| `docs/design/` | The design system: colours, type, components and layouts taken from the UI concept. Every screen follows it |

`docs/frontend-architecture.md` predates this structure and keeps its name. Guides about consuming the API are written by the backend side in `backend/docs/frontend_guide/`.

## File naming

Every new file uses:

```
[NNNN]_[name_of_the_file_in_relation_to_its_content].md
```

- `NNNN` is a four-digit, zero-padded sequence number, **counted per folder**: the next file in a folder takes the highest number there plus one. Numbers are never reused.
- The name is lower-case `snake_case` and describes the content, e.g. `0002_feed_virtualisation.md`.

## Writing a document

- Start with a `#` title and, for plans and discoveries, the date (`YYYY-MM-DD`).
- A discovery says what was found, where it came from, and what was decided because of it.
- A plan lists its tasks with a status and is updated as work happens.
- When a document is superseded, say so at its top and link the newer one; don't delete it.
