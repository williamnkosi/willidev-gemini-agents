---
name: bootstrap-ts-project
description: Bootstraps or hardens a TypeScript monorepo (pnpm + Turborepo, ESLint + Prettier, Vitest, Zod, dependency-cruiser, Husky/Commitlint) or single frontend + backend TS repository with ARCHITECTURE.md and mechanical boundary checks.
---

# Bootstrap TypeScript Project

Use this skill when starting a new JavaScript/TypeScript project or adding missing TypeScript factory guardrails (`tsconfig`, ESLint, Prettier, `dependency-cruiser`, `ARCHITECTURE.md`, and Git hooks) to an existing repository.

## Default Greenfield Stack

- **Monorepo**: `pnpm` workspaces + `Turborepo` (v2)
- **Language**: Strict TypeScript (ESM)
- **Web**: `Next.js`
- **Mobile**: `Expo`
- **Standalone Backend**: `Fastify` (unless otherwise specified)
- **Relational Persistence**: `PostgreSQL` + `Drizzle ORM` (when required)
- **UI State & Forms**: `Zustand` (shared client state), `TanStack Query` (server state), `React Hook Form` (non-trivial forms)
- **Lint & Format**: `ESLint` flat config + `Prettier`
- **Tests**: `Vitest`
- **Runtime Validation**: `Zod`
- **Architecture Enforcement**: `dependency-cruiser` (enforcing `rules/architecture.md`)
- **Git Guardrails**: Husky + Commitlint (via `setup-git-hooks`)

## Steps

1. **Inspect Existing Repository**
   - Check topology (monorepo `apps/*` + `packages/*` vs. single frontend + backend vs. single package).
   - Detect existing package manager and lockfile (`pnpm-lock.yaml`, `yarn.lock`, `package-lock.json`, `bun.lock*`). Respect existing tooling—never overwrite working configs or mix lockfiles.
   - Inventory which files already exist: `pnpm-workspace.yaml`, `turbo.json`, `tsconfig*.json`, `eslint.config.*`, `.prettierrc*`, `.dependency-cruiser.*`, `ARCHITECTURE.md`, `commitlint.config.mjs`, and `.husky/`.

2. **Confirm Target Layout & Missing Tooling**
   - Confirm with the user before adding dependencies or scaffolding directories:
     - **Full monorepo**: `apps/{api,web,mobile}` + `packages/{contracts,config}`
     - **Single frontend + backend**: `apps/{api,web}` (or `apps/{api,mobile}`) + `packages/contracts` (or single-app layout with documented lean CRUD choice if applicable)
   - List only the missing templates and dev dependencies that will be added.

3. **Copy Missing Templates**
   - From `templates/ts-factory/`, copy only missing files to the repository root:
     - `tsconfig.base.json`
     - `eslint.config.mjs`
     - `.prettierrc.json` & `.prettierignore`
     - `.dependency-cruiser.mjs`
     - `turbo.json` (for monorepos)
   - Copy `templates/architecture/ARCHITECTURE.md` to `ARCHITECTURE.md` if absent.
   - For a greenfield monorepo missing `pnpm-workspace.yaml`, create:
     ```yaml
     packages:
       - "apps/*"
       - "packages/*"
     ```
   - Adapt web/mobile `tsconfig.json` files to extend `tsconfig.base.json` with `"module": "ESNext"`, `"moduleResolution": "Bundler"`, and `"noEmit": true`.

4. **Install Missing Dev Dependencies & Audit**
   - Verify dependency compatibility before installation (runtime/Node version, TypeScript, framework, and peer dependencies), avoid duplicate or speculative packages, and obtain approval for any dependency outside the approved stack in `rules/architecture.md`.
   - Using the repository's package manager (default `pnpm`), install only missing root dev dependencies:
     ```bash
     pnpm add -Dw typescript eslint @eslint/js typescript-eslint eslint-config-prettier prettier dependency-cruiser vitest turbo
     ```
     *(Drop `-w` for single-package repos and omit `turbo` if not using Turborepo. Add `zod` as a runtime dependency in `packages/contracts` or the relevant app.)*
   - Run the package audit command (`pnpm audit`, `yarn npm audit`, or `npm audit`) and flag any high/critical vulnerabilities.

5. **Wire Root Scripts & Git Hooks**
   - Ensure the root `package.json` includes:
     - `build`: `turbo run build` (or package build script)
     - `typecheck`: `turbo run typecheck` (or `tsc --noEmit`)
     - `lint`: `eslint .`
     - `format`: `prettier --write .`
     - `format:check`: `prettier --check .`
     - `arch:check`: `depcruise apps packages --config .dependency-cruiser.mjs` (or `depcruise src --config .dependency-cruiser.mjs` for single-app repos)
     - `test`: `turbo run test` (or `vitest run`)
   - Run the `setup-git-hooks` skill to configure `commitlint.config.mjs`, `.husky/commit-msg`, `.husky/pre-push`, and `"postinstall": "husky || true"`.

6. **Populate `ARCHITECTURE.md`**
   - Replace placeholders with the repository's real apps, packages, dependency boundaries, quality gates, and initial ADRs (including documenting any lean CRUD backend exception).

7. **Verify All Quality Gates**
   - Execute `typecheck`, `lint`, `format:check`, `arch:check`, and `test` (plus `build` if apps exist).
   - Report the exact commands executed, observed pass/fail outcomes, and any files created or skipped.
