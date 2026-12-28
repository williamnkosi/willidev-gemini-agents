# Architecture

> Per-repository blueprint following the TypeScript Agent Factory hybrid architecture (`rules/architecture.md`). Update this file whenever adding an app/package or making a major architectural decision.

## Overview & Target Surfaces

- **Project**: `<project-name>`
- **Topology**: Monorepo (`pnpm` workspaces + `Turborepo`) | Single Frontend + Backend
- **Surfaces**:
  - **Backend**: `<e.g., apps/api — Fastify (default; or specify alternative)>`
  - **Web**: `<e.g., apps/web — Next.js>`
  - **Mobile**: `<e.g., apps/mobile — Expo / React Native (or remove if unused)>`
  - **Persistence**: `<e.g., PostgreSQL + Drizzle ORM (when relational persistence is required)>`
- **Toolchain**: `pnpm` · Turborepo (multi-app) · TypeScript (strict, ESM) · ESLint · Prettier · Vitest · Zod · dependency-cruiser · Husky + Commitlint · UI: Zustand · TanStack Query · React Hook Form

## Workspace Map

```text
.
├── apps/
│   ├── api/                 # Backend (Ports & Adapters)
│   │   └── src/
│   │       ├── core/        # Pure TS business logic + Port interfaces
│   │       ├── adapters/    # Inbound (http, webhooks) & outbound (db, SDKs)
│   │       └── shared/      # Typed domain errors, Zod env config, logger
│   ├── web/                 # Web app (Feature-Sliced)
│   │   └── src/
│   │       ├── features/    # <feature>/ with public index.ts barrel
│   │       └── shared/      # UI primitives, theme, utils, API client
│   └── mobile/              # Expo / RN app (Feature-Sliced)
│       └── src/
│           ├── features/    # <feature>/ with public index.ts barrel
│           └── shared/      # Theme, UI primitives, storage, API client
└── packages/
    ├── contracts/           # Shared Zod schemas + inferred TS types
    └── config/              # Shared tsconfig / ESLint presets (optional)
```

*(For a single frontend + backend repo without a monorepo, keep the same app patterns and remove unused directories.)*

## App Architecture Patterns

- **Backend (`apps/api`) — Ports & Adapters**:
  - `src/core/` holds pure domain logic and port interfaces (`*Repository`, `*Gateway`). Zero framework, ORM, or adapter imports.
  - `src/adapters/` implements thin inbound transports (validate input → call `core/` → map domain errors) and outbound integrations (implement core ports).
  - *Lean CRUD note*: If this backend is a small single-frontend CRUD service without multi-transport needs, `src/features/<name>/{routes,service,repo}.ts` may be used—document that choice in the ADR table below.
- **Web (`apps/web`) & Mobile (`apps/mobile`) — Feature-Sliced**:
  - `src/features/<name>/` encapsulates screens/components, hooks, local state, and feature API calls, exporting its public API via `index.ts`.
  - `src/shared/` contains generic, reusable primitives and base clients with no imports from `src/features/`.

## Dependency & Import Boundaries

| From | Allowed | Forbidden |
| :--- | :--- | :--- |
| `apps/*` | `packages/*` (via public `exports` / `index.ts`) | Other sibling `apps/*` |
| `packages/*` | Other `packages/*` (acyclic) | Any `apps/*` |
| `src/core/` | Pure TS, `src/shared/`, `packages/contracts` | `src/adapters/`, HTTP/ORM/DB/UI frameworks |
| `src/adapters/` | `src/core/`, `src/shared/`, `packages/contracts`, external SDKs | Sibling `apps/*` |
| `src/shared/` | External libs, `packages/*` | `src/features/` |
| `src/features/<a>/` | `src/shared/`, `packages/*`, `src/features/<b>/index.ts` | Internal files inside `src/features/<b>/` |
| All modules | Acyclic dependency graph | Circular imports |

Boundaries are enforced mechanically via `.dependency-cruiser.mjs` (`pnpm arch:check`).

## Runtime Validation & Error Handling

- **Shared contracts**: Request/response DTOs and Zod schemas live in `packages/contracts`; infer TypeScript types with `z.infer<typeof Schema>`.
- **External edges**: Validate HTTP params/query/body, webhooks, third-party API JSON, `process.env` at startup, and untrusted local storage at runtime.
- **Errors**: Throw typed domain errors (with stable `code` fields) in `src/core/` and map them to transport responses in one centralized inbound adapter handler. Never leak stack traces or secrets.

## Quality Gates

Run from the repository root (or via Turborepo):

| Gate | Command | Purpose |
| :--- | :--- | :--- |
| Typecheck | `pnpm typecheck` | Strict TypeScript check across all workspaces |
| Lint | `pnpm lint` | ESLint flat config (bans `any`, floating promises) |
| Format | `pnpm format:check` | Prettier formatting check |
| Architecture | `pnpm arch:check` | `dependency-cruiser` boundary & cycle check |
| Test | `pnpm test` | Vitest unit/integration suites |
| Build | `pnpm build` | Production build across workspaces |

## Architecture Decision Records (ADR)

| ID | Date | Decision | Rationale / Trade-off | Status |
| :--- | :--- | :--- | :--- | :--- |
| ADR-001 | YYYY-MM-DD | Hybrid architecture (Ports & Adapters backend, Feature-Sliced UI) | Decouples core logic for fast tests while keeping UI apps cohesive | Accepted |
| ADR-002 | YYYY-MM-DD | `<Decision title>` | `<Why this choice and key trade-offs>` | Proposed |
