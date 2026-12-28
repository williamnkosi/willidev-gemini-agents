# Git Hooks Template

Copy these files into the root of any Node/JS/TS repository to enforce Conventional Commits and branch naming.

## Files Included

- `commitlint.config.mjs` — extends `@commitlint/config-conventional`
- `.husky/commit-msg` — validates commit messages via `commitlint`
- `.husky/pre-push` — validates branch names against `^(feat|fix|chore|docs|refactor|test|ci|perf|release|hotfix)/([0-9]+-)?[a-z0-9]+([.-][a-z0-9]+)*$`

## Setup

1. Install dev dependencies (default `pnpm`; `npm`/`yarn` work identically):
   ```bash
   pnpm add -D husky @commitlint/cli @commitlint/config-conventional
   ```

2. Add `"postinstall"` to `package.json`:
   ```json
   {
     "scripts": {
       "postinstall": "husky || true"
     }
   }
   ```

3. Copy `commitlint.config.mjs` and `.husky/` to your repository root and ensure hooks are executable:
   ```bash
   chmod +x .husky/commit-msg .husky/pre-push
   pnpm run postinstall
   ```
