# Session Handover

> **Status:** experimental — not yet validated in a test round.
>
> The one mid-phase handover mechanism for every phase (Phase 1, Phase 2, Maintenance, bug fix). Produces `docs/handover.md`, the single file a new session needs to resume. Works with any AI harness.
>
> **Relation to the Phase 1 → 2 handoff:** that one-time prompt, printed when Phase 1 ends and owned by `kit/phase-1-bootstrap.md`, starts Phase 2 in a fresh session. This guide covers pauses *inside* a phase, including inside Phase 2 after the handoff. The two never overlap: the handoff prompt is not written to `docs/handover.md`, and a handover never replaces it.

---

## Triggers

| Trigger | Action |
|---|---|
| **Natural seam** | Offer a handover before starting the next step, after a seam step completes. |
| **Stress signal** | 3 or more steps completed in the current session (steps completed in earlier sessions do not count; the counter restarts at every resume) → offer at the next natural seam. |
| **User request** | "hand over", "new session", "checkpoint", "session is getting big" → execute immediately; do not offer. |

Natural seams (nothing mid-flight, state is on disk):

| Phase | Seam steps |
|---|---|
| Phase 1 | Any step whose hard gate has just cleared |
| Phase 2 | After Step 2 (Plan: spec and plan on disk, no code), Step 3 (Implement: code on the feature branch; the handover commits it), Step 4 (Review: findings fixed; the handover commits it), Step 7 (Ship, `scope: feature` with `pending` features left: everything committed; the Unit is the next feature and the resume step is Step 1) |
| Maintenance / bug fix / admin site | After any hard gate (Maintenance: after the Intake gate; admin: after the Scope gate, or after the shell checkpoint passes) |
| Adopt | Any step whose hard gate has just cleared (Steps 2, 3, 4), and after Step 8 |

Offer format (blockquote, then wait for the reply). Do not offer at other steps.

> **Session checkpoint.** Step [N] is complete and nothing is mid-flight. Say **"hand over"** to pause here and continue in a new session, or anything else to proceed to Step [N+1].

---

## Context Review

Runs first on every handover (seam, stress or user request). Scan the current session's conversation only, from its first message to the trigger; never earlier sessions, other units' log sections or the repository. The only files read are `AGENTS.md` and `CLAUDE.md`. Look for lasting knowledge that belongs in the project-root `AGENTS.md` (and `CLAUDE.md` when the project has one), so the next session does not have to be told again.

**Candidates** (only what is true beyond this unit and not already in a file the new session reads):
- a user correction or stated preference about how to work (style, tools, "never do X", "always ask before Y")
- a command, path, env var or setup step that was discovered by trial and error (build, test, run, lint, deploy)
- a repo convention or pitfall found while working (naming, layout, a flaky or slow test, a file never to edit)
- a repeated failure and the fix that worked
- an architectural or workflow decision with no artifact yet

**Not candidates:** step progress, the unit's own decisions (spec, plan, `docs/` and the session log own those), anything already in `AGENTS.md`, `CLAUDE.md` or the kit's project workflow block, one-off details, secrets.

**Process:**
1. Read the current `AGENTS.md` / `CLAUDE.md` first, so nothing is proposed twice. Use whichever exists; never create the other. If neither exists, propose creating `AGENTS.md` (the harness-neutral file) containing only the accepted lines, and say so in the permission request; the user may decline, and then the proposals are deferred (step 5).
2. Draft at most 5 proposals, each one line: a category tag (`Preference`, `Command`, `Convention`, `Pitfall` or `Decision`, matching the candidate list), the rule as it would be written, the target file, and the point in the conversation that prompted it. None found: say "No project-context additions found" and go on.
3. Ask permission before changing any file. Present the proposals as a numbered list, each with its exact text and target file, and wait. The user accepts all, some (by number), edits or rejects. No reply, or anything other than an explicit acceptance, means nothing is written.
4. Write only the accepted lines, as a small change under the file's existing headings, and show the resulting diff. Never rewrite the file, never touch the kit's `## Workflow (craft-kit)` block.
5. A proposal the user defers goes to Open Decisions in the handover document, never into the file unasked.

Accepted edits (including a newly created file) are part of the handover: the WIP commit in Before Writing includes them (a seam with nothing else to commit makes a docs-only WIP commit), and under the Phase 1 and Adopt exception they stay uncommitted and are listed with the other files.

---

## Before Writing

**Clean seam:** confirm the completed step is `complete` in the phase's session log. If there are uncommitted code changes (Phase 2 after Implement or Review; bug fix at its Verify gate) or accepted Context Review edits, WIP-commit them on the feature or fix branch. Then go to the Capture Checklist.

**Mid-step (user-triggered, typically Implement or E2E):** resolve partial work first.

1. Identify which plan tasks have complete code on the feature branch.
2. Commit the complete work as a WIP commit (handover is the one place besides Ship where commits happen).
3. For partial code, apply the one rule: **commit only what compiles cleanly; every other uncommitted change is stashed (`git stash push -m "handover: <task>"`, listed under In-Progress State) or discarded, and its task is flagged "restarted in new session" in the session log.** Never leave partial writes in the working tree.
4. Set the step to `blocked` in the session log with reason `session handover`.

**Phase 1 and Adopt exception:** both make exactly one commit (Phase 1 at Step 8, Adopt at Step 7), so their documents stay uncommitted at a handover. Do not commit. List every file under `docs/`, plus `AGENTS.md` / `CLAUDE.md` when Context Review changed them, in the handover document and tell the user to keep the working folder (the same checkout) for the new session.

**Rule (all other phases):** after these steps the working tree is clean apart from `docs/handover.md` and the session log (`git status` shows no other uncommitted change). Untracked files outside the unit are allowed only if gitignored or named by path in the handover's In-Progress State. Never hand over with uncommitted writes; a new session cannot recover unsaved work. A stash is saved work only if it is named in the handover document.

---

## Capture Checklist

- [ ] Project name (`docs/idea-brief.md` or `package.json → name`)
- [ ] Phase, unit (feature slug / bug slug / release slug), current step number and name
- [ ] Sub-progress: what within the step is done, what remains
- [ ] Session log status per step for the current unit only (Phase 1: `docs/phase-1-session.md`; Phase 2: `docs/phase-2-session.md`; bug fix: `docs/bug-session.md`; Maintenance: `docs/maintenance-session.md`; Adopt: `docs/adopt-session.md`); never read or copy other units' sections
- [ ] Paths and approval status of the step's artifacts (spec, plan, intake.md …); plan task counts if applicable
- [ ] Current branch (`git branch --show-current`) if code is involved
- [ ] Decisions made this session not captured in an artifact
- [ ] Blockers

Keep the document short: Where We Are, Next Action, and open decisions only. Anything already in the session log, spec, plan, or `docs/known-issues.md` is linked by path, never copied. Write every path from the file system (`ls`, `git`), never from memory; kit files use their real names (`kit/orchestrator-conventions.md`, not `docs/…`).

---

## Handover Document

Write to `docs/handover.md`. Fill every `[bracket]`. Write each path as plain backticked text, never wrapped in a markdown link. Tables have no blank lines between rows.

**If `docs/handover.md` already exists:** it is an unconsumed handover (the New Session Bootstrap deletes it once consumed). Read its `Generated`, Phase, Unit, and Step first.
- Same phase and unit: the new document supersedes it. Overwrite, and mention the replaced one's step in Open Decisions if it differs.
- Different phase or unit: do not overwrite silently. Tell the user and ask whether to replace it or finish the earlier unit first.

```
# Session Handover — [project-name]

**Generated:** [YYYY-MM-DD HH:MM local time]
**Reason:** [natural seam after Step N | stress signal | user request]

## Where We Are

| Field | Value |
|---|---|
| Phase | [Phase 1 | Phase 2 (scope: all|feature) | Maintenance | Bug fix | Admin site | Adopt] |
| Unit | `[feature-slug | bug-slug | project]` |
| Step | Step [N] — [Step Name] |
| Status | [complete | in progress — sub-progress] |

## Completed Artifacts

Verify each path exists on disk before proceeding.

| Artifact | Path | Notes |
|---|---|---|
| [Spec] | `[path]` | [approved] |
| Session log | `[path]` | updated to this handover point |
| [Branch] | `[branch]` | [N commits] |

## In-Progress State

[What was happening at handover. Mid-Implement: every plan task with status complete / restarted / not started. Mid-E2E: every criterion as pass / fail / not run. Clean seam: "Step [N] complete. Ready to begin Step [N+1]."]

## Open Decisions

[Unit-scoped decisions not yet reflected in the artifacts, or "None — all decisions are captured in the artifacts above." Standing project constraints go in known-issues or the constitution, not here.]

## Next Action

[One specific instruction naming one step and one file: the first thing the new session does. Verify paths on disk; do not hedge.]

## Resumption Prompt

Paste everything below as the first message in the new session.

====

I am resuming **[phase]** work on **[project-name]**.

**Phase file:** `[kit/phase-….md]`
**Unit:** `[slug]`
**Resume at:** Step [N] — [Step Name] (`[step file path, or the phase file section for steps written inline]`)
**Handover document:** `docs/handover.md` — read this first.

Verify these exist before doing anything else:
- `[artifact path]`
- `[session log path]`

**In-progress state:** [one sentence from above]
**Next action:** [verbatim from above]
**Open decisions:** [from above, or "None"]

Emit the Step [N] banner per `kit/orchestrator-conventions.md`, then execute the next action.
Do not re-run any step recorded as `complete` in the session log.
```

---

## New Session Bootstrap

1. Read `docs/handover.md` in full; the resumption prompt is only a summary.
2. Verify every path in the document exists: each "Completed Artifacts" row and every other backticked path (kit files resolve in the installed kit directory, conventions rule 12). If any is missing, stop and report it.
3. Emit the banner for the resumption step and continue per the step file. The session log is the authoritative record of what is done; never re-run a `complete` step.
4. Set the resumed step to `in progress` in the session log; the handover left it `blocked`.
5. Once the log shows the step in progress, delete `docs/handover.md`. It is a one-time handoff, not a record.
