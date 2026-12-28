---
trigger: always_on
description: Hybrid TypeScript architecture, monorepo workspace boundaries, strict type safety, runtime validation, and enforcement gates for all JS/TS repositories.
---

# TypeScript Architecture & Boundaries

Follow these rules across all JavaScript/TypeScript repositories (monorepos with web, mobile, and backend, as well as single frontend + backend projects).

## 1. Precedence

Inspect and follow the target repository's own `ARCHITECTURE.md`, ADRs, `tsconfig*.json`, and established conventions first. Apply the factory defaults below to greenfield repositories, new apps/packages, or unstructured areas.

## 2. Default Greenfield Toolchain

When a repository does not already specify alternatives:

- **Monorepo**: `pnpm` workspaces + `Turborepo`
- **Language**: strict TypeScript (ESM)
- **Lint & Format**: `ESLint` + `Prettier`
- **Tests**: `Vitest`
- **Runtime Validation**: `Zod`
- **Architecture Enforcement**: `dependency-cruiser`
- **Git Guardrails**: Husky + Commitlint (per `rules/git-workflow.md`)
- **State Management (UI)**: `useState` / `useReducer` (local) + `Zustand` (shared client slices)
- **Data Fetching (UI)**: `TanStack Query`
- **Forms (UI)**: `React Hook Form`
- **Dependencies**: No new libraries without approval

## 3. Monorepo & Workspace Boundaries (`apps/*` + `packages/*`)

- **Allowed flow**: `apps/*` → `packages/*`.
- **Forbidden imports**:
  - `packages/*` importing from `apps/*`.
  - Any app (`apps/web`, `apps/mobile`, `apps/api`) importing directly from a sibling app.
  - Deep imports that bypass a package's declared `exports` or public `index.ts`.
- **Shared contracts**: Place shared API DTOs, Zod schemas, and inferred TypeScript types (`z.infer<...>`) in `packages/contracts` (or the repo's shared contracts package) as the single source of truth across backend, web, and mobile.

## 4. Hybrid App Architecture

### Backend (`apps/api` or server apps) — Ports & Adapters

- `src/core/`: Pure TypeScript business/domain logic and Port interfaces (`*Repository`, `*Gateway`, etc.).
  - **Forbidden imports**: `src/adapters/`, HTTP frameworks (`fastify`, `@fastify/*`, `express`, `hono`, `koa`, `@nestjs/*`), ORMs/DB drivers (`prisma`, `@prisma/*`, `drizzle-orm`, `pg`, `mongoose`), and UI frameworks (`react`, `react-native`, `expo`).
- `src/adapters/`: Thin inbound adapters (HTTP routes, webhooks, queues) and outbound adapters (DB repositories, third-party SDKs implementing core ports). Validate inputs at edges, call `core/`, and map typed domain errors to transport responses.
- `src/shared/`: Typed domain errors (with stable error codes), Zod-validated startup env config, logger, and shared primitives.
- **Lean CRUD exception**: For small single-frontend + simple CRUD backends without multi-transport needs, `src/features/<name>/{routes,service,repo}.ts` is acceptable as long as routes stay thin and business logic stays decoupled from HTTP request/response objects. Record the choice in `ARCHITECTURE.md`.

### Web (`apps/web`) & Mobile (`apps/mobile`) — Feature-Sliced

- `src/features/<name>/`: Feature-scoped screens/components, hooks, local state, and feature API calls, exposed through one public barrel (`index.ts`).
- `src/shared/`: Reusable UI primitives, theme/tokens, utilities, and base API/auth clients.
- **Forbidden imports**:
  - `src/shared/` importing from `src/features/`.
  - One feature importing another feature's internal files (import only via public `index.ts`, or promote shared code to `src/shared/` or `packages/*`).

### Cycles

- **Zero circular dependencies** across files and workspace packages.

## 5. TypeScript & Runtime Boundary Hygiene

- Enable strict TypeScript settings: `strict: true`, `noUncheckedIndexedAccess: true`, `verbatimModuleSyntax: true`, and use `import type` for type-only imports.
- Ban `any`, unsafe `as` casts, and unjustified `@ts-ignore` / `@ts-expect-error`. Prefer `unknown` with type narrowing or schema parsing; justify rare exceptions inline.
- Validate all external/untrusted data at runtime with Zod (or the repo's existing validator): HTTP params/query/body, webhooks, third-party API JSON, `process.env` at startup, and untrusted local storage.
- Keep side effects (DB, network, clock, filesystem, env) behind ports or injectable dependencies so unit tests run deterministically in Vitest.

## 6. Enforcement & Decision Gate

- **`planner`**: Specify workspace/module boundaries, shared Zod/TS contracts, and architectural trade-offs before coding. Confirm greenfield or major structural decisions with the user.
- **`coder`**: Implement strictly within these boundaries, update `ARCHITECTURE.md` when adding apps/packages or recording ADRs, and run mechanical gates (`typecheck`, `lint`, `format:check`, `arch:check`, `test`, `build`).
- **`reviewer`**: Treat boundary leaks, circular dependencies, `any`/unsafe casts, unvalidated external inputs, and undocumented architectural drift as blocking issues.
