---
name: setup-git-hooks
description: Scaffolds and verifies mandatory Git hooks (Husky + Commitlint), Conventional Commits, branch naming enforcement, and automatic postinstall hook setup in a Node/JS/TS repository.
---

# Setup Git Hooks & Branch/Commit Rules

Use this skill when bootstrapping a new JS/TS project or when a repository is missing mandatory Commitlint + Husky Git hooks. Always apply this at the repository (or monorepo) root `package.json`.

## Required Files & Config

1. **`package.json`** (repo/monorepo root):
   - Dev dependencies: `husky`, `@commitlint/cli`, `@commitlint/config-conventional`
   - Script: `"postinstall": "husky || true"`
2. **`commitlint.config.mjs`**:
   - Extends `@commitlint/config-conventional`.
3. **`.husky/commit-msg`**:
   - Runs `npx --no -- commitlint --edit "$1"`.
4. **`.husky/pre-push`**:
   - Enforces branch naming regex:
     `^(feat|fix|chore|docs|refactor|test|ci|perf|release|hotfix)/([0-9]+-)?[a-z0-9]+([.-][a-z0-9]+)*$`

## Steps

1. **Inspect Existing Setup**:
   - Check whether `commitlint.config.mjs`, `.husky/commit-msg`, `.husky/pre-push`, and `"postinstall": "husky || true"` already exist at the repo root.
   - If all are already present and valid, do not overwrite them—report that the repo is already compliant.
2. **Install Dev Dependencies** (only if missing):
   - Respect the repository's existing package manager and lockfile (`pnpm`, `yarn`, `npm`, or `bun`), defaulting to `pnpm` on greenfield repos, to install `husky`, `@commitlint/cli`, and `@commitlint/config-conventional` as root dev dependencies.
3. **Add `postinstall` Script**:
   - Ensure `"postinstall": "husky || true"` is present in the root `package.json` under `"scripts"`.
4. **Copy Template Files** (only missing ones):
   - Copy `commitlint.config.mjs`, `.husky/commit-msg`, and `.husky/pre-push` from `templates/git-hooks/`.
   - Ensure `.husky/commit-msg` and `.husky/pre-push` are executable (`chmod +x .husky/commit-msg .husky/pre-push`).
5. **Initialize & Verify**:
   - Run the package manager's `postinstall` script (e.g., `pnpm run postinstall`) or `npx husky` to ensure `core.hooksPath` is configured.
   - Verify with a dry-run check of `commitlint` (e.g., `echo "feat: test commit" | pnpm exec commitlint`, or `npx commitlint`) and confirm the branch regex matches the current feature branch.
