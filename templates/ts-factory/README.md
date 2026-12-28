# TypeScript Factory Template

Starter configuration files enforcing strict TypeScript, ESLint + Prettier, Turborepo v2 tasks, and mechanical hybrid architecture boundaries (`dependency-cruiser`) across JS/TS repositories.

## Files Included

- `tsconfig.base.json` — strict ESM TypeScript base config (`strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`).
- `eslint.config.mjs` — ESLint v9+ flat config with `typescript-eslint` type-checked rules (bans `any`, enforces `import type`, catches floating promises) and `eslint-config-prettier`.
- `.prettierrc.json` & `.prettierignore` — consistent formatting defaults and ignores.
- `.dependency-cruiser.mjs` — enforces zero cycles, `apps/*` → `packages/*`, no app-to-app imports, backend `src/core/` purity, `src/shared/` isolation, and feature barrel-only imports (monorepo and single-app).
- `turbo.json` — Turborepo v2 task pipeline (`build`, `typecheck`, `lint`, `format:check`, `arch:check`, `test`, `dev`).

## Setup

1. Install dev dependencies at the repository root (default `pnpm`):

   ```bash
   pnpm add -Dw typescript eslint @eslint/js typescript-eslint eslint-config-prettier prettier dependency-cruiser vitest turbo
   ```

   *(For single-package repos, drop the `-w` flag and omit `turbo` if not using Turborepo.)*

2. Copy the templates you need to your repository root (and `templates/architecture/ARCHITECTURE.md` to `ARCHITECTURE.md`).

3. Add root scripts to `package.json`:

   ```json
   {
     "scripts": {
       "build": "turbo run build",
       "typecheck": "turbo run typecheck",
       "lint": "eslint .",
       "format": "prettier --write .",
       "format:check": "prettier --check .",
       "arch:check": "depcruise apps packages --config .dependency-cruiser.mjs",
       "test": "turbo run test"
     }
   }
   ```

   *(For single-app repos, run `depcruise src --config .dependency-cruiser.mjs` for `arch:check`.)*

## Adapting `tsconfig.base.json` per App

- **Node / Backend (`apps/api`, `packages/*`)**: extend `tsconfig.base.json` directly (`module: "NodeNext"`, `moduleResolution: "NodeNext"`).
- **Web & Mobile (`apps/web`, `apps/mobile`)**: extend `tsconfig.base.json` and override `"module": "ESNext"`, `"moduleResolution": "Bundler"`, `"noEmit": true` (plus `"jsx": "react-jsx"` or framework preset as needed).
