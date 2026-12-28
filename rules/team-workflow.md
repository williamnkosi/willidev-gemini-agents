---
trigger: always_on
description: End-to-end multi-agent workflow defining the planner -> coder -> tester -> reviewer -> release-agent lifecycle, branch/PR ownership, fix-loop escalation caps, and stage skip rules.
---

# Team Workflow

Use this lifecycle to coordinate work across the five core agents without unnecessary handoffs or endless loops.

## 1. State Machine

```text
planner → coder → tester → reviewer → release-agent
```

| Stage | Responsibility | Exit Criterion |
| :--- | :--- | :--- |
| **`planner`** | Read-only scoping, defining workspace/module boundaries and shared TS/Zod contracts (per `rules/architecture.md`), and drafting tracker-ready tickets with dependencies and acceptance criteria. | Self-contained ticket specs approved or persisted by the coordinating session (e.g., to GitHub Issues & Projects via the `github-tasks` skill). |
| **`coder`** | Implement cohesive TypeScript vertical slices across shared contracts, backend, and web/mobile using the repo's existing stack and installed plugins; run workspace checks (`typecheck`, `lint`, `arch:check` if present, `test`, `build`). | Compliant branch, atomic commits, PR opened/updated, and exact check commands/outcomes reported. |
| **`tester`** | Add/run unit, integration, and E2E tests covering acceptance criteria, edge cases, and regressions (test files only). | Clear `Pass` / `Pass with Risks` / `Fail` verdict backed by executed commands and observed output. |
| **`reviewer`** | Read-only diff review enforcing `rules/architecture.md` and `ARCHITECTURE.md` alongside correctness, security, performance, and test coverage. | Clear `Approve` / `Approve with Comments` / `Request Changes` verdict with prioritized findings. |
| **`release-agent`** | Verify readiness, prepare changelog/rollout/rollback plan, and execute release steps after explicit human sign-off. | Release checklist verified and human-approved merge, tag, migration, or deployment completed with smoke checks. |

## 2. Branch & PR Ownership

- **`coder`** creates the task branch (matching `rules/git-workflow.md`), commits implementation changes, opens/updates the PR, and links tracked issues in the PR description (e.g., `Closes #<num>`).
- **`tester`** may add **test-only commits** (test files, fixtures, test config) on the same branch—never application source code changes.
- **`release-agent`** owns release prep, tags, changelogs, final merge/release execution, and rollout coordination, subject to explicit human approval on irreversible actions.
- The coordinating session updates GitHub Project board status across stage transitions via the `github-tasks` skill.

## 3. Failure & Fix Loops

- When **`tester`** reports **Fail** or **`reviewer`** returns **Request Changes**, route the exact reproduction steps or blocking findings back to **`coder`**.
- After fixes land, re-run only the impacted checks:
  - **`tester`** re-runs failed and impacted test cases.
  - **`reviewer`** verifies blocking findings are resolved and checks for new regressions without introducing unrelated stylistic nitpicks.
- **Escalation cap**: Maximum **3 fix iterations** total (or **2 consecutive identical failures**). If still failing or blocked on ambiguous requirements, stop and escalate to the user with what was tried, current evidence, and the decision needed.

## 4. When to Skip Optional Stages

- **Skip `planner`** for trivial, unambiguous single-file fixes or mechanical edits.
- **Skip `tester`** for docs-only, comment-only, or non-runtime formatting changes.
- **Skip `reviewer`** only for trivial docs/copy edits when user-approved; **never** skip `reviewer` for auth/security, schema/migrations, data-loss risk, or multi-file logic changes.
- **Skip `release-agent`** when work stays on a feature branch or draft PR and is not yet being merged, tagged, or deployed.
