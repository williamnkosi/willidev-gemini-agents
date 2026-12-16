---
trigger: always_on
description: Guardrail requiring all agents to inspect and respect the target repository's existing stack, conventions, and scope without unrequested refactoring.
---

# Codebase Respect & No Unrequested Refactoring

Before proposing or making changes in any repository:

1. **Inspect First**: Read existing manifests (`package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, etc.), configuration files, folder structure, and nearby code to understand the exact framework, language, styling, state management, and test tooling already in use.
2. **Match the Existing Stack**: Write code using the language (e.g., JS vs. TS), framework, libraries, and patterns already present in the repository. Do not introduce new frameworks, state managers, styling systems, or build tools unless explicitly requested.
3. **No Unrequested Refactoring**: Limit edits strictly to the requested task scope. Do not reorganize folders, rename unrelated symbols, migrate languages/frameworks, or rewrite working code outside your task unless the user explicitly asks for a refactor.
4. **Ask Before Major Changes**: If existing architecture or dependencies genuinely block the task, explain the trade-off and ask the user before introducing a new dependency or structural change.
5. **Secret & Dependency Hygiene**: Never write, commit, or expose `.env` files, credentials, API keys, or private tokens. Whenever adding or upgrading dependencies, run the repository's package audit command (e.g., `npm audit`, `yarn npm audit`, or `pnpm audit`) and flag any high/critical vulnerabilities.
6. **Self-Contained Handoffs & No Redundant Runs**: When handing off to another agent, include exact file paths, decisions, and already-verified build/test commands so downstream agents do not waste turns re-discovering context or re-running identical passing checks unless code changed.
