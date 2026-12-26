---
name: setup-git-hooks
description: Scaffolds and verifies mandatory Git hooks (Husky + Commitlint), Conventional Commits, branch naming enforcement, and automatic postinstall hook setup in a Node/JS/TS repository.
---

# Setup Git Hooks & Branch/Commit Rules

Use this skill when bootstrapping a new project or when a repository is missing mandatory Commitlint + Husky Git hooks.

## Required Files & Config

1. **`package.json`**:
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
   - Check whether `commitlint.config.mjs`, `.husky/commit-msg`, `.husky/pre-push`, and `"postinstall": "husky || true"` already exist.
   - If all are already present and valid, do not overwrite them—report that the repo is already compliant.
2. **Install Dev Dependencies** (only if missing):
   - Use the project's package manager (`npm`, `pnpm`, or `yarn`) to install `husky`, `@commitlint/cli`, and `@commitlint/config-conventional` as dev dependencies.
3. **Add `postinstall` Script**:
   - Ensure `"postinstall": "husky || true"` is present in `package.json` under `"scripts"`.
4. **Copy Template Files** (only missing ones):
   - Copy `commitlint.config.mjs`, `.husky/commit-msg`, and `.husky/pre-push` from `templates/git-hooks/`.
   - Ensure `.husky/commit-msg` and `.husky/pre-push` are executable (`chmod +x .husky/commit-msg .husky/pre-push`).
5. **Initialize & Verify**:
   - Run `npx husky` (or the package manager's `postinstall` script) to ensure `core.hooksPath` is configured.
   - Verify with a dry-run check of `commitlint` (e.g., `echo "feat: test commit" | npx commitlint`) and confirm the branch regex matches the current feature branch.
