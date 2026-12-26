# willidev-gemini-agents

Central repository for reusable Gemini agent definitions across projects.

## Agents

| Agent | File | Focus |
| :--- | :--- | :--- |
| **Planner** | [`agents/planner.md`](./agents/planner.md) | Product & technical planning, scoping, architecture decisions, and drafting tracker-ready tasks |
| **Coder** | [`agents/coder.md`](./agents/coder.md) | Stack-agnostic frontend, mobile, backend, full-stack, and infra implementation using existing conventions and installed plugins |
| **Tester** | [`agents/tester.md`](./agents/tester.md) | Test planning, automated unit/integration/E2E verification (test files only), and bug reporting |
| **Reviewer** | [`agents/reviewer.md`](./agents/reviewer.md) | Code quality, architecture, stack-appropriate best practices, security, and maintainability |
| **Release Agent** | [`agents/release-agent.md`](./agents/release-agent.md) | Versioning, changelogs, rollout sequencing, readiness checks, rollback plans, and approval-gated releases |

## Rules

| Rule | File | Scope |
| :--- | :--- | :--- |
| **Codebase Respect** | [`rules/codebase-respect.md`](./rules/codebase-respect.md) | Always-on guardrail to inspect and match the repo's existing stack without unrequested refactoring |
| **Git Workflow** | [`rules/git-workflow.md`](./rules/git-workflow.md) | Always-on Conventional Commits, branch naming regex, and Husky/Commitlint hook requirements |
| **Team Workflow** | [`rules/team-workflow.md`](./rules/team-workflow.md) | Always-on `planner → coder → tester → reviewer → release-agent` handoffs, branch/PR ownership, retry cap, and skip rules |

## Skills

| Skill | File | Purpose |
| :--- | :--- | :--- |
| **GitHub Tasks** | [`skills/github-tasks/SKILL.md`](./skills/github-tasks/SKILL.md) | On-demand workflow for creating, linking, and updating GitHub Issues and GitHub Projects boards from `planner` specs |
| **Setup Git Hooks** | [`skills/setup-git-hooks/SKILL.md`](./skills/setup-git-hooks/SKILL.md) | On-demand workflow for scaffolding and verifying Husky + Commitlint in any repository |

## Templates

- [`templates/git-hooks/`](./templates/git-hooks/README.md) — Ready-to-copy `commitlint.config.mjs`, `.husky/commit-msg`, and `.husky/pre-push` hook files.

## Structure

Each agent lives in `agents/<name>.md` with YAML frontmatter (`name`, `description`) followed by its role instructions, workflow, guidelines, and output format. Tool/MCP bindings are intentionally omitted so every agent stays portable across environments and can be wired to specific tools per project. `coder` is intentionally stack-agnostic and pairs with installed framework/platform plugins (such as official Expo, Vercel/React, Modern Web Guidance, Flutter, Firebase, Google Cloud, Linear, and GitHub) for stack expertise.

## Usage

Copy or symlink `agents/`, `rules/`, and `skills/` (or individual files) into your target project's agent configuration directory (for example, `.agents/` or `.gemini/`), or reference them directly as reusable system prompts.
