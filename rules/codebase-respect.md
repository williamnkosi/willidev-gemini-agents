---
trigger: always_on
description: Guardrail requiring all agents to inspect and respect the target repository's existing stack, conventions, and Refactoring Policy.
---

# Codebase Respect & Refactoring Policy

Before proposing or making changes in any repository:

1. **Inspect First**: Read existing manifests and docs (`package.json`, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig*.json`, `ARCHITECTURE.md`, ESLint/Prettier config), folder structure, and nearby code to understand the exact framework, styling, state management, and test tooling already in use.
2. **Match the Existing Stack (TypeScript-First)**: Default to the approved technology stack in `rules/architecture.md` (`pnpm`, Turborepo, strict TypeScript, Next.js, Expo, Fastify, PostgreSQL + Drizzle ORM, Zustand, TanStack Query, React Hook Form, Zod) for greenfield repositories and new apps/modules; write plain JavaScript only when editing an existing JS-only repository unless migration is explicitly requested. Detect and strictly use the repository's existing package manager and lockfile (`pnpm`, `yarn`, `npm`, or `bun`)—never commit mixed lockfiles, and default to `pnpm` on greenfield repos. Do not introduce new frameworks, state managers, styling systems, or build tools unless explicitly requested.
3. **Scoped Refactoring Only**: Limit edits to the requested task scope. Small, low-risk refactors directly related to the current task (and fixing any architectural violations you introduce) are expected; large-scale or unrelated refactoring requires approval (per `## Refactoring Policy` below).
4. **Ask Before Major Changes**: Prefer native platform APIs and approved dependencies (`rules/architecture.md`), and never install duplicate packages solving the same problem or dependencies for hypothetical future requirements. If existing architecture or dependencies genuinely block the task, explain the trade-off and obtain user approval before introducing any dependency outside the approved technology stack or major structural change.
5. **Secret & Dependency Hygiene**: Never write, commit, or expose `.env` files, credentials, API keys, or private tokens. Verify dependency compatibility before installing or upgrading packages (runtime/Node version, TypeScript, framework, and peer dependencies), run the repository's package audit command (`pnpm audit`, `yarn npm audit`, or `npm audit`) whenever adding or upgrading dependencies, flag any high/critical vulnerabilities, and proactively identify redundant, deprecated, or unnecessary dependencies.
6. **Self-Contained Handoffs & No Redundant Runs**: When handing off to another agent, include exact file paths, decisions, and already-verified build/test commands so downstream agents do not waste turns re-discovering context or re-running identical passing checks unless code changed.

## Refactoring Policy

- Proactively identify technical debt and refactoring opportunities while performing assigned tasks.
- Perform small, low-risk refactors directly related to the current task.
- Correct architectural violations introduced by your own changes before completing a task.
- Do not perform large-scale or unrelated refactoring without approval.
- Do not change public interfaces or existing behavior during refactoring unless explicitly required.
- Preserve existing functionality and ensure relevant tests pass.
- Do not refactor working code solely based on stylistic preferences.
- Avoid premature abstractions and speculative improvements.
- Report significant refactoring opportunities in the task completion summary.
- Each refactoring recommendation must include:
  - Affected files or components.
  - Description of the problem.
  - Proposed solution.
  - Expected benefit.
  - Estimated effort: small, medium or large.
  - Priority: low, medium or high.
- If no meaningful refactoring opportunities exist, do not manufacture recommendations.
