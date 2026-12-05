# Cleanup rules: full kit

`<kit>/` is the kit folder found in `SKILL.md` step 1. Files stay in English. Archive destinations are under `docs/archive/` (committed, never read automatically).

## Before the scan

- Read `docs/backlog.json`. A feature is **shipped** only with `status: shipped` and a `shipped` event.
- A session-log unit covers the feature IDs on its `Scope:` line (a range such as `F01–F11` is inclusive), else the IDs in its heading, else the feature whose lowercase kebab-case name is the heading. A `## Step …` heading with no steps table belongs to the unit above it.
- **Stale table:** a `docs/phase-2-session.md` unit with unfinished rows and no `Outcome:` line, whose features are all shipped, and whose branch, if the section names one that still exists, gets no `+` line from `git cherry <base branch> <branch>` (base branch: `<kit>/orchestrator-conventions.md` rule 17). It was shipped outside Step 7: the unit counts as shipped. List the table under Noticed. A branch with `+` lines may have been squash-merged: ask under Noticed, and on a yes show a revised table.
- In progress (off limits, in every document): `in-progress` features, and any session-log section with a steps table that has a row other than `complete` or `skipped`, stale tables excepted. A unit that matches no feature is not shipped.
- **Stale handover:** `docs/handover.md` for work that is finished: a Phase 2 unit whose features are all shipped, or a bug fix whose `docs/bug-session.md` section holds only `Outcome:` lines; neither with a newer unfinished table. It blocks nothing; offer deleting it as its own row. Any other handover is current.
- A release not marked `shipped` although it has no `pending` or `in-progress` Must feature and at least one `shipped` feature: list under Noticed.
- Run `node <kit>/scripts/lint-docs.js` and keep the output for comparison.

## Per unit and append-only

| Target | Condition | Action |
|---|---|---|
| `docs/phase-2-session.md`, `docs/E2E-TESTS.md` | lint `growth:` warning, shipped units not collapsed, or stale tables | Do not redo it here: tell the user to run `<kit>/phase-log-collapse.md`, best before this cleanup (it frees `e2e-runs/` citations). Name what it will not shrink: unshipped units, static, non-functional and hand-off sections |
| `docs/maintenance-session.md` sections | the feature is registered (all rows `complete` or `skipped`) | collapse to the `## <slug>` heading, `Outcome:` and cancellation lines |
| `docs/bug-session.md` sections | all rows done and the fix commit is on the base branch (`git log <base branch> --grep "resolves <bug-slug>"`), whatever the Output cell says | collapse to the heading and `Outcome:` line |
| `specs/**/plan.md` | every feature it covers (named in its title or tasks) is shipped | delete only if each `## Architecture Impact` item is recorded in `architecture.md` or `constitution.md`; an item the code no longer has is obsolete, not missing. Show `Impact merged: yes` or `missing: <items>` in the row's Why; missing: keep the plan |
| `specs/<slug>/intake.md` | shipped, `Admin: no`, Fit `fits` or `extends` | delete. Keep admin and `does not fit` intakes |
| `specs/bugs/<slug>/assess.md` | the fix commit is on the base branch (as above) | archive to `docs/archive/bugs/<slug>.md`; delete instead only when the commit or PR text already states the root cause |
| `docs/known-issues.md` | rows whose Status starts with `fixed` | move to `docs/archive/known-issues.md`; `open` and `accepted` stay. Other wording (such as `resolved`): list under Noticed |
| `## Release <slug>` blocks in `docs/roadmap.md` | that release is `shipped` or `cancelled` in the backlog | move to `docs/archive/roadmap-releases.md`; keep the numbered template sections and the generated feature table |
| `specs/<slug>/screens/`, `designs/<slug>/` | shipped | default **keep** (a later change to the feature reads them); offer to archive large design files, and name large git-ignored exports under `designs/` |
| `spec.md` of a behavior later replaced by another feature | the newer spec or intake says so | keep; offer one line `Superseded by <path>` under its header, or under that feature's heading in a combined spec. Do not change `Status` |

**Sections without an `Outcome:` line** (logs from an older kit): write it in the format of `<kit>/phase-maintenance.md` (Register) or `<kit>/phase-bug-fix.md` (Step 3), using only the section, the backlog and git (`unknown` otherwise), and show it in the proposal. Before removing notes, list every decision, waiver and unverified check in them with where it still lives; one recorded nowhere else stays under the `Outcome:` line.

## One-time (only once a first release is `shipped`)

| Target | Action |
|---|---|
| `market-notes.md`, `scaffold-checklist.md`, `phase-1-kickoff.md`, `requirements/`, `phase-1-session.md` (all steps finished) | archive under `docs/archive/phase-1/` |
| `preview/` | archive or delete. Say that Screen Design (also for new features) and Implement read it when present; without it, UI work follows `DESIGN.md` and the designs |
| `prototype/` | archive all but `prototype-brief.md` (a Screen Design re-entry reads it) |
| `adopt-session.md`, `adopt/survey.md` | archive; if `constitution.md` cites the survey as evidence, update the path |

## Stale or optional

| Target | Action |
|---|---|
| `api.md` | Phase 2 does not maintain it. Offer: keep, refresh (`<kit>/phase-api-backfill.md`), or replace with its metadata block plus `n/a: declined by the user on <date>` so the upgrade check does not recreate it |
| `diagrams/*.html` and `.json` that no longer match their markdown source | offer delete (set that document's `Diagrams` line to `none`) or a re-render |
| git-ignored files in `diagrams/` other than each diagram's `.html` and its same-named `.json` source | render by-products: offer delete (**permanent**) |
| `ONBOARDING.html` that no longer matches the project | offer refresh (`<kit>/phase-onboarding.md`) or delete |
| `e2e-runs/` (git-ignored, **permanent**) | keep the three most recently modified run folders, and each folder or file cited anywhere under `docs/` outside `docs/archive/`; offer the rest, loose files included. In kept folders, also offer every file over 1 MB, cited or not (device logs, videos), with its size and the documents citing it. Say which citations, `docs/archive/` included, will stop resolving |

## Living documents: shorten only

| Target | What may go |
|---|---|
| `AGENTS.md`, `CLAUDE.md` (outside the kit block) | duplicates, lines that contradict the current commands or layout, lines already stated in `constitution.md` that this file only repeats |
| `architecture.md` | offer moving "Options Considered" detail to `docs/archive/architecture-decisions.md`; keep the headings with a pointer. Decision, system overview, data and integration stay |
| `idea-brief.md` | offer moving the source trace and resolved gaps to the archive; **Product Shape stays** (Phase 2 reads it) |
| `E2E-TESTS.md` static sections | prerequisites, services, test data and troubleshooting entries that no current case uses |

`data-model.md`, `flows.md`, `constitution.md`, `DESIGN.md`: do not shorten here. Report any contradiction with the code that you noticed.

Keep as they are: `roadmap.md` main sections, `MODELS.md`, `.craft-kit.json`, `ship-checklist.md`, `docs/archive/`.

## Links after moving or deleting

- **Moved:** rewrite each path to the new location, also in documents marked keep or shorten-only; leave `Last updated` as is. List these edits with the move's row.
- **Deleted:** history stays as written: `docs/archive/`, `docs/backlog.json`, session logs, `[Src: …]` notes, `Based on` lines, ship-checklist `Source` cells and notes, roadmap `## Release` blocks, and `e2e-runs/` citations you named in the proposal. Any other mention that sends a reader or a step to the file (such as a ship-checklist `Check (evidence)` cell): fix it in the row, even in a kept document (never `docs/backlog.json`), or keep the file.

## Checks after applying

1. `node <kit>/scripts/lint-docs.js`: no new error, and no new warning compared with before. Report any that appear; do not edit a file outside the approved table to silence one.
2. `node <kit>/scripts/render-backlog.js` exits 0 if `roadmap.md` changed.
3. Search `docs/`, `AGENTS.md` and `README.md` for each moved or deleted path: none remains outside the history listed above.
