# willidev-gemini-agents

Central TypeScript / JavaScript-ecosystem **Agent Factory** for reusable Gemini agent definitions, architecture rules, skills, and mechanical guardrails—tailored for **pnpm + Turborepo monorepos** (Web + Mobile + Backend) as well as single frontend + backend JS/TS projects.

## Agents

| Agent | File | Focus |
| :--- | :--- | :--- |
| **Planner** | [`agents/planner.md`](./agents/planner.md) | Product & technical planning, workspace/module boundaries, shared Zod/TS contracts, and tracker-ready tasks |
| **Coder** | [`agents/coder.md`](./agents/coder.md) | TypeScript engineer for monorepos, Web (Next.js/React), Mobile (Expo/RN), and Node/TS backends (Fastify, PostgreSQL/Drizzle) within hybrid boundaries |
| **Tester** | [`agents/tester.md`](./agents/tester.md) | Vitest/Jest unit tests, isolated port tests, Zod contract & adapter checks, web/mobile E2E verification (test files only) |
| **Reviewer** | [`agents/reviewer.md`](./agents/reviewer.md) | Diff-scoped review enforcing `rules/architecture.md`, strict TS hygiene, runtime validation, security, and performance |
| **Release Agent** | [`agents/release-agent.md`](./agents/release-agent.md) | Changesets/semver, frozen-lockfile builds, backward-compatible backend → web → mobile rollouts, and approval-gated releases |

## Rules

| Rule | File | Scope |
| :--- | :--- | :--- |
| **Architecture** | [`rules/architecture.md`](./rules/architecture.md) | Always-on approved technology stack, dependency policy, hybrid architecture (Ports & Adapters backend, Feature-Sliced web/mobile), workspace boundaries, strict TS, Zod validation, and completion gates |
| **Codebase Respect** | [`rules/codebase-respect.md`](./rules/codebase-respect.md) | Always-on guardrail to inspect JS/TS repos, follow TypeScript-first, lockfile and dependency hygiene, and apply the Refactoring Policy |
| **Git Workflow** | [`rules/git-workflow.md`](./rules/git-workflow.md) | Always-on Conventional Commits, branch naming regex, and Husky/Commitlint hook requirements for JS/TS repos |
| **Team Workflow** | [`rules/team-workflow.md`](./rules/team-workflow.md) | Always-on `planner → coder → tester → reviewer → release-agent` handoffs, branch/PR ownership, retry cap, and skip rules |

## Skills

| Skill | File | Purpose |
| :--- | :--- | :--- |
| **Bootstrap TS Project** | [`skills/bootstrap-ts-project/SKILL.md`](./skills/bootstrap-ts-project/SKILL.md) | On-demand runbook to scaffold or harden a TypeScript monorepo or full-stack JS/TS repo with strict configs, `ARCHITECTURE.md`, and boundary checks |
| **GitHub Tasks** | [`skills/github-tasks/SKILL.md`](./skills/github-tasks/SKILL.md) | On-demand workflow for creating, linking, and updating GitHub Issues and GitHub Projects boards from `planner` specs |
| **Setup Git Hooks** | [`skills/setup-git-hooks/SKILL.md`](./skills/setup-git-hooks/SKILL.md) | On-demand workflow for scaffolding and verifying Husky + Commitlint at the root of any JS/TS repository |

## Templates

- [`templates/architecture/ARCHITECTURE.md`](./templates/architecture/ARCHITECTURE.md) — Per-repository architecture blueprint with workspace map, dependency table, quality gates, and ADR log.
- [`templates/ts-factory/`](./templates/ts-factory/README.md) — Strict `tsconfig.base.json`, ESLint v9 flat config (`eslint.config.mjs`), Prettier config, Turborepo v2 `turbo.json`, and `.dependency-cruiser.mjs` mechanical boundary rules.
- [`templates/git-hooks/`](./templates/git-hooks/README.md) — Ready-to-copy `commitlint.config.mjs`, `.husky/commit-msg`, and `.husky/pre-push` hook files.

## Structure

Each agent lives in `agents/<name>.md` with YAML frontmatter (`name`, `description`) followed by its role instructions, workflow, guidelines, and output format. Tool/MCP bindings are intentionally omitted so every agent stays portable across environments. The factory uses a **hybrid architecture**: **Ports & Adapters** for backend services (with a documented lean CRUD exception for small apps), **Feature-Sliced** modules for web/mobile apps, and shared **Zod + TypeScript contracts** in `packages/contracts`, enforced both by always-on rules and mechanically via `dependency-cruiser`, strict TypeScript, and ESLint. `coder` pairs with installed JS/TS ecosystem plugins (such as official Expo, Vercel/React, Modern Web Guidance, Firebase, Google Cloud, Linear, and GitHub).

## Usage

Copy or symlink `agents/`, `rules/`, `skills/`, and `templates/` (or individual files) into your target project's agent configuration directory (for example, `.agents/` or `.gemini/`), or reference them directly as reusable system prompts. For new projects, run the `bootstrap-ts-project` skill to copy the factory templates and initialize Git hooks.
