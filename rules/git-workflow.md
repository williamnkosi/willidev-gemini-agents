---
trigger: always_on
description: Mandatory Git branch naming, Conventional Commits, and Husky/Commitlint hook requirements for all projects.
---

# Git Hooks & Branch/Commit Rules

Every repository must enforce the following Git standards:

1. **Conventional Commits** (`@commitlint/config-conventional`):
   - Format: `<type>(<optional-scope>): <description>` (e.g., `feat: add login screen`, `fix(auth): handle token refresh`).
   - Enforced by `commitlint.config.mjs` + `.husky/commit-msg`.

2. **Branch Naming**:
   - Must match: `^(feat|fix|chore|docs|refactor|test|ci|perf|release|hotfix)/([0-9]+-)?[a-z0-9]+([.-][a-z0-9]+)*$`
   - Examples: `feat/user-profile`, `fix/123-login-crash`, `ci/add-checks`, `perf/cache-queries`, `release/v1.2.0`, `hotfix/456-auth-fix`.
   - Enforced by `.husky/pre-push` (skipping pushes directly to `main`/`master` only if explicitly permitted by the repo).

3. **Automatic Hook Installation (Node/JS/TS repos)**:
   - Repositories with a `package.json` must include `"postinstall": "husky || true"` so hooks install automatically.
   - In non-Node repositories (e.g., Python, Go, Rust), follow the same branch naming and Conventional Commit rules without introducing a `package.json` unless explicitly requested.

## Agent Behavior

- Always create branches and write commit messages that satisfy the rules above on the first try.
- Never bypass hooks with `--no-verify` unless explicitly instructed by the user.
- If a target project already has these files configured, leave them intact. If any are missing when bootstrapping or updating a Node/JS/TS repo, use the `setup-git-hooks` skill (and `templates/git-hooks/`) to add them.
