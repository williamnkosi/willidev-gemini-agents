# willidev-gemini-agents

Central repository for reusable Gemini agent definitions across projects.

## Agents

| Agent | File | Focus |
| :--- | :--- | :--- |
| **Planner** | [`agents/planner.md`](./agents/planner.md) | Product & technical planning, scoping, architecture decisions, and task breakdowns |
| **UI/UX Designer** | [`agents/ui-ux-designer.md`](./agents/ui-ux-designer.md) | User flows, screen layouts, design tokens, component states, and accessibility |
| **Expo Coder** | [`agents/expo-coder.md`](./agents/expo-coder.md) | React Native / Expo UI, navigation, state management, and cross-platform performance |
| **Frontend Web Coder** | [`agents/frontend-web-coder.md`](./agents/frontend-web-coder.md) | React & TypeScript web UI, responsive layouts, state management, accessibility, and web performance |
| **Backend Coder** | [`agents/backend-coder.md`](./agents/backend-coder.md) | API design, data modeling, auth/security rules, and server-side logic |
| **Tester** | [`agents/tester.md`](./agents/tester.md) | Test planning, automated unit/integration/E2E verification, and bug reporting |
| **Reviewer** | [`agents/reviewer.md`](./agents/reviewer.md) | Code quality, architecture, mobile/backend best practices, security, and maintainability |
| **Release Agent** | [`agents/release-agent.md`](./agents/release-agent.md) | Versioning, changelogs, rollout sequencing, readiness checks, and rollback plans |

## Rules

| Rule | File | Scope |
| :--- | :--- | :--- |
| **Codebase Respect** | [`rules/codebase-respect.md`](./rules/codebase-respect.md) | Always-on guardrail to inspect and match the repo's existing stack without unrequested refactoring |
| **Git Workflow** | [`rules/git-workflow.md`](./rules/git-workflow.md) | Always-on Conventional Commits, branch naming regex, and Husky/Commitlint hook requirements |

## Skills

| Skill | File | Purpose |
| :--- | :--- | :--- |
| **Setup Git Hooks** | [`skills/setup-git-hooks/SKILL.md`](./skills/setup-git-hooks/SKILL.md) | On-demand workflow for scaffolding and verifying Husky + Commitlint in any repository |

## Templates

- [`templates/git-hooks/`](./templates/git-hooks/README.md) — Ready-to-copy `commitlint.config.mjs`, `.husky/commit-msg`, and `.husky/pre-push` hook files.

## Structure

Each agent lives in `agents/<name>.md` with YAML frontmatter (`name`, `description`) followed by its role instructions, workflow, guidelines, and output format. Tool/MCP bindings are intentionally omitted so every agent stays portable across environments and can be wired to specific tools per project.

## Usage

Copy or symlink `agents/`, `rules/`, and `skills/` (or individual files) into your target project's agent configuration directory (for example, `.agents/` or `.gemini/`), or reference them directly as reusable system prompts.
