---
name: github-tasks
description: Creates, links, and updates GitHub Issues and GitHub Projects v2 board items from planner ticket specs, including duplicate checks, role/priority mapping, dependency wiring, and status transitions.
---

# GitHub Projects & Issues Tasks

Use this skill to persist drafted ticket specs into **GitHub Issues** and track them on a **GitHub Projects** board via the `gh` CLI.

## When to Use

- Persisting `planner`'s drafted ticket specs into GitHub Issues and adding them to a GitHub Project board.
- Moving project board `Status` values across `planner → coder → tester → reviewer → release-agent`.
- Filing follow-up bug or tech-debt issues from `tester` or `reviewer` reports when requested.

## Per-Project Configuration ("Where")

Keep repository-specific targets out of this shared skill. Configure them in the target project's rules (`AGENTS.md`, `GEMINI.md`, or `.agents/rules/`):

```yaml
# GitHub tracker target
repo: owner/repo
project_owner: owner-or-org
project_number: 1
status_map:
  drafted: Todo        # or Backlog
  coding: In Progress
  verifying: In Review # or In Progress
  shipped: Done
```

If a project does not declare these values yet:
1. Resolve the repo with `gh repo view --json nameWithOwner --jq .nameWithOwner`.
2. List candidate boards with `gh project list --format json` (or `--owner <org>`).
3. Confirm the target repo and project board with the user before writing.

## Field, Label & Dependency Mapping ("How")

- **Owner role labels**: `agent:coder`, `agent:tester`, `agent:reviewer`, `agent:release-agent`.
  - Check existing labels first: `gh label list -R <owner/repo> --limit 100 --json name`.
  - Reuse equivalent labels already in the repo, or create missing ones once confirmed:
    `gh label create <name> -R <owner/repo> --description "<role description>" --color <6-char-hex> --force`
- **Priority**: Set the Project's `Priority` single-select field if present (using exact option names from `gh project field-list`); otherwise apply `priority:urgent`, `priority:high`, `priority:medium`, or `priority:low` labels if the repo uses priority labels.
- **Board Status**: Always inspect actual field and option names first with `gh project field-list <number> --owner <owner> --format json`—never guess column names. Map stage transitions to existing columns (typically: drafted → `Backlog`/`Todo`, `coder` implementing → `In Progress`, `tester`/`reviewer` verifying PR → `In Review` or `In Progress`, merged/released → `Done`).
- **Dependencies**: Create prerequisite issues first, then link natively with `--blocked-by <nums>` on `gh issue create` (or `gh issue edit <num> -R <owner/repo> --add-blocked-by <nums>`). Also include `Depends on: #<num>` in the issue body as a readable fallback, and use `--parent <num>` when attaching to a parent/epic issue.

### Issue Body Template

```markdown
## Goal
<1–2 sentence summary of the outcome>

## Owner
`coder` | `tester` | `reviewer` | `release-agent`

## Dependencies
- Depends on: #<num> (or None)

## Relevant Files & Contracts
- `<path/to/file>` — <context, schema, or contract notes>

## Acceptance Criteria
- [ ] <Concrete, verifiable checklist item>
```

## Workflow

1. **Check Auth & Existing State**
   - Run `gh auth status` to verify authentication. If `gh project` fails due to missing `project` scope or expired auth, notify the user to grant access—never run interactive `gh auth login` or `gh auth refresh`.
   - Check open issues to avoid duplicates:
     `gh issue list -R <owner/repo> --state open --limit 50 --json number,title,labels,url`
   - Inspect project fields and exact single-select option names:
     `gh project field-list <number> --owner <owner> --format json`
2. **Confirm Before Bulk Writes**
   - Present a concise summary table (titles, owners, priorities, dependencies, target repo, and project board) and confirm before creating multiple issues or new labels/fields, unless the user already explicitly requested immediate creation.
3. **Create Issues in Dependency Order**
   - Create prerequisites first so issue numbers are available for `--blocked-by`:
     `gh issue create -R <owner/repo> --title "<title>" --body "<body>" --label "agent:coder"`
   - Add `--blocked-by <nums>` and/or `--parent <num>` when applicable (or wire afterwards with `gh issue edit <num> -R <owner/repo> --add-blocked-by <nums>`).
   - If GraphQL write egress returns `HTTP 403`, fall back to REST for issue creation:
     `gh api -X POST repos/<owner>/<repo>/issues -f title="<title>" -f body="<body>"`
4. **Add to GitHub Project & Set Fields**
   - Add each created issue URL to the project board:
     `gh project item-add <number> --owner <owner> --url <issue-url> --format json`
   - Set `Status` (and `Priority` if the board has it)—only **one field** can be updated per `item-edit` invocation:
     `gh project item-edit <number> --owner <owner> --url <issue-url> --field "Status" --value "<option>"`
5. **Keep Issues & Board in Sync**
   - `coder` links PRs to tracked issues (e.g., `Closes #<num>` or `Refs #<num>`).
   - Update Project `Status` as tickets move through `In Progress`, `In Review`, and `Done`.
6. **Report Output**
   - Return a compact table of created/updated issues with issue number, title, owner, dependencies, board status, and clickable URL.
