---
trigger: always_on
description: Approved TypeScript technology stack, dependency policy, hybrid architecture, monorepo workspace boundaries, strict type safety, runtime validation, and completion gates for all JS/TS repositories.
---

# TypeScript Architecture & Boundaries

Follow these rules across all JavaScript/TypeScript repositories (monorepos with web, mobile, and backend, as well as single frontend + backend projects).

## 1. Precedence

- Inspect and follow the target repository's own `ARCHITECTURE.md`, ADRs, `tsconfig*.json`, and established stack/lockfile first (per `rules/codebase-respect.md`).
- Apply the **Approved Technology Stack** and architectural defaults below to greenfield repositories, new apps/packages, or unstructured areas.
- Apply the **Dependency Policy & Completion Gates** across **all** repositories.

## 2. Technology Stack and Dependency Policy

### Approved Technology Stack

- **Language**: All applications must be written in TypeScript (ESM) with strict mode enabled (`strict: true`, plus §5 settings).
- **Package Manager**: Use `pnpm` as the standard package manager.
- **Monorepo**: Use `Turborepo` (with `pnpm` workspaces) for multi-application repositories.
- **Web Applications**: Use `Next.js` for web applications.
- **Mobile Applications**: Use `Expo` for mobile applications.
- **Backend Services**: Use `Fastify` for standalone backend services unless otherwise specified.
- **Relational Persistence**: Use `PostgreSQL` and `Drizzle ORM` when relational persistence is required.
- **Client State**: Use `useState` / `useReducer` for local UI state and `Zustand` for shared client state.
- **Server State (Client)**: Use `TanStack Query` for client-side server state.
- **Forms**: Use `React Hook Form` for non-trivial forms.
- **Validation & Contracts**: Use `Zod` for runtime validation and shared API contracts.
- **Quality & Guardrail Tooling**: `ESLint` + `Prettier` (lint/format), `Vitest` (tests), `dependency-cruiser` (architecture boundaries), and Husky + Commitlint (Git guardrails per `rules/git-workflow.md`).

### Dependency Policy & Completion Gates

- Prefer approved dependencies over introducing alternatives.
- Do not install multiple packages that solve the same problem.
- Prefer native platform APIs when an external dependency provides no meaningful benefit.
- Do not install dependencies for hypothetical future requirements.
- Verify dependency compatibility before installation (runtime/Node version, TypeScript, framework, and peer dependencies), and run the repository's package audit command (`pnpm audit` or repo equivalent) after adding or upgrading dependencies.
- Require approval for dependencies outside the approved technology stack.
- Proactively identify redundant, deprecated, or unnecessary dependencies (report them in task summaries rather than performing unapproved unrelated removals).
- All projects must pass linting, type checking, testing, and applicable build checks before completion.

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

- **`planner`**: Specify workspace/module boundaries, shared Zod/TS contracts, approved-stack choices (flagging any dependencies outside the approved stack for approval), and architectural trade-offs before coding. Confirm greenfield or major structural decisions with the user.
- **`coder`**: Implement strictly within these boundaries and the Technology Stack and Dependency Policy (verifying compatibility and auditing dependencies, requesting approval for anything outside the approved stack, and flagging redundant/deprecated/unnecessary dependencies), update `ARCHITECTURE.md` when adding apps/packages or recording ADRs, and pass all applicable completion gates (`typecheck`, `lint`, `format:check`, `arch:check`, `test`, `build`).
- **`reviewer`**: Treat boundary leaks, circular dependencies, `any`/unsafe casts, unvalidated external inputs, unapproved/duplicate/speculative dependencies, missing completion checks, and undocumented architectural drift as blocking issues.
