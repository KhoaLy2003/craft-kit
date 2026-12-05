# Phase 2 · Step 7 — Ship

## Overview

- **Purpose**: Commit, push, open a pull request, and record the shipped features. Push and PR are outward-facing: they publish code beyond this machine.
- **Agent/Skill**: `finishing-a-development-branch` skill + general-purpose agent
- **Model**: `fast`
- **Gate**: `none`
- **Inputs**: the feature branch (changes uncommitted unless a handover committed some); `docs/backlog.json`; `docs/ship-checklist.md`
- **Outputs**:
  - committed branch; pushed branch and PR against the base branch (conventions rule 17; unless local-only) from `kit/templates/pr-description.md`
  - `shipped` event in `docs/backlog.json` per shipped feature; regenerated `docs/roadmap.md` table (`docs/backlog.html` is regenerated locally and git-ignored)
  - the unit collapsed in the session log and the E2E doc (E2E cases archived under `docs/archive/e2e/`); the unit's `plan.md` and a routine `intake.md` deleted; fixed known issues archived; the unit's `docs/handover.md` deleted; CI status reported to the user
- **Template**: `kit/templates/pr-description.md`, `kit/templates/ship-checklist.md`

## Rules

Work in this order.

### 1. Before the commit

- **Ship checklist.**
  - **Generate if missing.** If `docs/ship-checklist.md` is missing or `draft`, run Steps 1–4 of `kit/phase-ship-checklist-backfill.md` now (its review is the gate).
  - **Evaluate and fix.** For every item whose `Applies when` matches this cycle's changes, evaluate its `Check`; complete the item when it is a file edit inside this unit's scope (docs, changelog, version, env example) and re-check it. Show one table with `pass | fixed | n/a | blocked` (or waived by the user) and the evidence per item; never `pass` without evidence. A user-waived item is shown as `waived` and recorded in the Outcome line, not as `pass`. Where an item overlaps a bullet below (changelog, `AGENTS.md` sync, Impact merge), report that bullet's result rather than repeating the work.
  - **Blocked or stale stops Ship.** Any `blocked` item, or a stale item (its evidence path or command no longer exists), stops Ship: ask the user to resolve or waive it, and record a waiver in the Outcome line.
  - **Zero items.** A checklist the user approved with no items is recorded and not asked about again.
- **Impact merge (once per cycle).** Merge the unit's records into the shared docs, then keep each `Status: approved` and refresh `Last updated`:
  - spec `## Data & Flow Impact` → `docs/data-model.md` and `docs/flows.md` (extend the §4 matrix and screen inventory, update the §2 `erDiagram`). Compare fields, relationships, screens, and transitions, not just names; never duplicate rows. A wave-design feature has nothing to merge beyond its slice.
  - plan `## Architecture Impact` → `docs/architecture.md` (`ENV_SETUP.md` and `.env.example` were done at Step 2).
- **AGENTS.md sync.** If this cycle amended `docs/architecture.md`, or changed the install, start, build, or test commands or the folder layout, update the matching lines of the project-root `AGENTS.md`. Take commands from `docs/constitution.md` → Verification Commands, and update that table first if a command changed.
- **Re-verify.** If code changed since the last Definition of Done run, run it again (conventions → Definition of Done step 3).
- **Docs lint** (conventions rule 11). Fix errors; show warnings; warnings never block. For a stale warning on a doc this cycle already covered, set its `**Reviewed against:**` date instead of editing the body. A growth warning for this unit's own section is expected now; the collapse in section 4 clears it.
- **Known issues.** `scope: all` asks the user to fix or accept each `open` row (Status `accepted`) before the commit. Move every `fixed` row to `docs/archive/known-issues.md` (same table header; create it if missing); `open` and `accepted` rows stay. A new ID is one above the highest in both files. Stage both files when this cycle added or moved rows.
- **Handover.** If `docs/handover.md` names this unit, delete it so the commit carries the removal: a shipped unit has nothing to resume.
- **Product changelog.** If the project has a root `CHANGELOG.md`, add one entry under Unreleased in its format; never create one.
- **Secrets.** Confirm `.env` and `.test-accounts.json` are git-ignored (`git ls-files .test-accounts.json` returns nothing). `docs/E2E-TESTS.md` and `docs/ENV_SETUP.md` hold names and ids only, never values.

### 2. Commit

Commit everything except secrets.

- `scope: feature`: one commit referencing the feature slug.
- `scope: all`: one commit for all features, with the full scope in the message (for example `feat: complete <project> MVP — F01 through FNN`).

### 3. Push and open the PR

- **Pre-flight.** `git remote -v`; check a remote exists, the user is authenticated (`git ls-remote <remote>` succeeds), and which PR route exists (tool, CLI, or web UI). **CI trigger check:** take `runs on PRs to:` from the constitution's CI row; when missing, read the `on:` triggers in `.github/workflows/*.yml` (or the CI config named in Verification Commands) and record the result there. If the base branch (conventions rule 17) is not matched by the `pull_request` triggers, tell the user once, before pushing, that CI will not run. Name the remote URL and **get explicit confirmation before pushing**.
- **Local-only fallback.** If there is no remote, authentication fails, or the user declines:
  - commit on the feature branch; skip push and PR; record `local-only: not pushed` in the Outcome line
  - tell the user how to publish later (`git remote add origin <url>`, `git push -u origin <branch>`, open a PR)
  - append the `shipped` events with `evidence: local commit <short-sha>` and run the render script
- **Push and PR.** Push and open a PR against the base branch (no PR tool: give the user the branch name for the web UI). Never merge, never push to the base branch. Fill every section of the PR template; Known limitations lists the minor review findings deferred at Step 4 and the count of `open` known-issues rows.

### 4. Record the shipped features

Push first: the PR reference is the shipped event's evidence. Then:

1. Append a `shipped` event (`at`, `evidence`: the PR reference, e.g. `PR #7`; `source` and `by` default to `live` and `orchestrator`) to each feature built. Under `scope: all` that is every Must feature built in this pass.
2. Set `status: shipped` on every release that has no `pending` or `in-progress` Must feature left and at least one `shipped` feature. Should and Could features not built stay `pending`; `cancelled` features never hold a release open.
3. Run `node kit/scripts/render-backlog.js`.
4. **Collapse the unit (mandatory).**
   - **Session log.** Replace the unit's section in `docs/phase-2-session.md` with its `## <unit>` heading and one line: `Outcome: shipped, <PR ref>; <n> of <n> acceptance criteria PASS; <n> known issues.` A local-only ship writes `Outcome: local-only: not pushed, commit <sha>; ...`. Keep any earlier `Outcome:` lines of the unit. The full section is in the commit from item 2 (a CI-failure return reads it with `git show <sha>:docs/phase-2-session.md`); no archive copy is written.
   - **E2E doc.** For each feature shipped, move its Section 3 block and its Section 8 rows to `docs/archive/e2e/<feature-slug>.md` and leave one line where the block was: `Shipped <PR ref>; <n> of <n> PASS; archived: <path>`.
   - **Plan.** Delete the unit's plan (`scope: feature`: `docs/specs/<feature-slug>/plan.md`; `scope: all`: `docs/specs/plan.md`). Its `## Architecture Impact` was merged in section 1, so nothing else in it outlives the cycle; git history keeps the file. The spec stays. The deletion rides the same commit as the collapse (item 6); a CI-failure return to Step 4 does not need the plan (`p2-04-review.md` rule 2).
   - **Intake.** Delete each shipped feature's `docs/specs/<feature-slug>/intake.md`, if there is one, when it says `Admin: no` and its Fit is `fits` or `extends`. Keep an admin intake (it holds the agreed admin scope) and a `does not fit` intake (it records the amended document).
   - Archived files are read only when a step names them (the restore rule in `p2-05-e2e.md`).
5. Run `node kit/scripts/lint-docs.js` again: no growth warning for this unit may remain.
6. Commit and push `docs/backlog.json`, `docs/roadmap.md`, the collapsed `docs/phase-2-session.md` and `docs/E2E-TESTS.md`, `docs/archive/`, and the plan and intake deletions to the same branch so the same PR carries them.

### 5. CI status

Read the PR's check status **once** (needs a CI row in Verification Commands or pipeline config) and report it to the user; CI status is not written to the docs. Never wait indefinitely.

| Status | Action |
|---|---|
| `passing` | Report it |
| `pending` | Report it and ask the user |
| `failing` | Return to Step 4 **once per cycle** with the error output; the fix goes through review and the affected E2E scope reruns (`p2-05-e2e.md`); push to the same PR and check again. Still failing: ask the user; no second loop |
| `not-checked` | No CI, remote, or tool, or the trigger check found CI will not run for the PR base: report it with the reason (or `local-only: not pushed`) |

### 6. Other rules

- **No deploy.** Ship never deploys. If the PR's checks include a preview URL, report it.

## Completion Criteria

- [ ] Committed; user-confirmed remote pushed and PR open, or the local-only fallback recorded in the Outcome line
- [ ] CI status reported (a failing run returned to Step 4 at most once)
- [ ] `shipped` events with PR (or local commit) evidence for every feature built; releases closed; render script exits 0
- [ ] Ship checklist shown with every applicable item `pass`, `fixed`, or user-waived
- [ ] Impact merge done; unit collapsed; plan and routine intake deleted; fixed known issues archived; no handover left for this unit; `AGENTS.md` and root `CHANGELOG.md` updated where applicable; lint-docs reports no errors and no growth warning for this unit
- [ ] `scope: feature` with `pending` features left: the user answered the next-step question; nothing started unprompted

## Transitions

### Next

**`scope: feature`, `pending` features left.** Select the next feature (feature loop in `kit/guides/phase-2-feature-scope.md`). Do not start it; this is a clean seam. Ask and wait:

> **Feature [slug] is shipped.** Next in build order is [next-slug] — [one-line name]. Reply **"start"** to begin Step 1 here (if its dependency's PR is not merged, Step 3 will ask you to merge it or branch from it), **"hand over"** to continue in a new session, name a different `pending` feature (its `depends_on` must be `shipped`), or **"stop"** to end here.

- `start`: restart at Step 1 for the next feature.
- `hand over`: write `docs/handover.md` per `kit/guides/session-handover.md`: Phase 2, Unit `<next-slug>`, Step 1 — Spec.
- a feature name: check its `depends_on` are all `shipped`, then restart at Step 1 for it.
- `stop`: end here; leave the backlog as is.

**Otherwise** (`scope: all`, or none left). The release is complete; offer:

- `kit/phase-maintenance.md`, to add the next feature or report a bug
- `kit/phase-bug-fix.md`, for a reported defect

## References

- `finishing-a-development-branch` skill
