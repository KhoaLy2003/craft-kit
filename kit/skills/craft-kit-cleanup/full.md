# Cleanup rules: full kit

`<kit>/` is the kit folder found in `SKILL.md` step 1. Files stay in English. Archive destinations are under `docs/archive/` (committed, never read automatically).

## Before the scan

- Read `docs/backlog.json`. A feature is **shipped** only with `status: shipped` and a `shipped` event.
- In progress (off limits): `in-progress` features, and any session-log section with a steps table that has a row other than `complete` or `skipped`.
- Run `node <kit>/scripts/lint-docs.js` and keep the output for comparison.

## Per unit and append-only

| Target | Condition | Action |
|---|---|---|
| `docs/phase-2-session.md`, `docs/E2E-TESTS.md` | lint `growth:` warning, or shipped units not collapsed | Do not redo it here: tell the user to run `<kit>/phase-log-collapse.md` |
| `docs/maintenance-session.md` sections | the feature is registered (all rows done) | collapse to the `## <slug>` heading, `Outcome:` and cancellation lines |
| `docs/bug-session.md` sections | the fix is committed and its PR is merged | collapse to the heading and `Outcome:` line |
| `specs/**/plan.md` | every feature it covers is shipped | delete (check its `## Architecture Impact` is in `architecture.md`; report a gap and keep the plan) |
| `specs/<slug>/intake.md` | shipped, `Admin: no`, Fit `fits` or `extends` | delete. Keep admin and `does not fit` intakes |
| `specs/bugs/<slug>/assess.md` | PR merged | archive to `docs/archive/bugs/<slug>.md`; delete instead only when the commit or PR text already states the root cause |
| `docs/known-issues.md` | rows with Status `fixed` | move to `docs/archive/known-issues.md`; `open` and `accepted` stay |
| `## Release <slug>` blocks in `docs/roadmap.md` | that release is `shipped` or `cancelled` in the backlog | move to `docs/archive/roadmap-releases.md`; keep the numbered template sections and the generated feature table |
| `specs/<slug>/screens/`, `designs/<slug>/` | shipped | default **keep** (a later change to the feature reads them); offer to archive large design files |
| `spec.md` of a behavior later replaced by another feature | the newer spec or intake says so | keep; offer one line under its header: `Superseded by <path>`. Do not change `Status` |

## One-time (only once a first release is `shipped`)

| Target | Action |
|---|---|
| `market-notes.md`, `scaffold-checklist.md`, `phase-1-kickoff.md`, `requirements/`, `phase-1-session.md` (all steps finished) | archive under `docs/archive/phase-1/` |
| `preview/` | archive or delete; UI work then follows `DESIGN.md` and the designs. Say so |
| `prototype/` | archive all but `prototype-brief.md` (a Screen Design re-entry reads it) |
| `adopt-session.md`, `adopt/survey.md` | archive; if `constitution.md` cites the survey as evidence, update the path |

## Stale or optional

| Target | Action |
|---|---|
| `api.md` | Phase 2 does not maintain it. Offer: keep, refresh (`<kit>/phase-api-backfill.md`), or replace with its metadata block plus `n/a: declined by the user on <date>` so the upgrade check does not recreate it |
| `diagrams/*.html` and `.json` that no longer match their markdown source | offer delete (set that document's `Diagrams` line to `none`) or a re-render |
| `ONBOARDING.html` that no longer matches the project | offer refresh (`<kit>/phase-onboarding.md`) or delete |
| `e2e-runs/` (git-ignored, **permanent**) | keep the three newest runs and every folder `docs/E2E-TESTS.md` still references; offer the rest, and say that evidence paths in `docs/archive/e2e/` will stop resolving |

## Living documents: shorten only

| Target | What may go |
|---|---|
| `AGENTS.md`, `CLAUDE.md` (outside the kit block) | duplicates, lines that contradict the current commands or layout, lines already stated in `constitution.md` that this file only repeats |
| `architecture.md` | offer moving "Options Considered" detail to `docs/archive/architecture-decisions.md`; keep the headings with a pointer. Decision, system overview, data and integration stay |
| `idea-brief.md` | offer moving the source trace and resolved gaps to the archive; **Product Shape stays** (Phase 2 reads it) |
| `E2E-TESTS.md` static sections | prerequisites, services, test data and troubleshooting entries that no current case uses |

`data-model.md`, `flows.md`, `constitution.md`, `DESIGN.md`: do not shorten here. Report any contradiction with the code that you noticed.

Keep as they are: `roadmap.md` main sections, `MODELS.md`, `.craft-kit.json`, `ship-checklist.md`, `docs/archive/`.

## Checks after applying

1. `node <kit>/scripts/lint-docs.js`: no new error, and no new warning compared with before. Report any that appear; do not edit a file outside the approved table to silence one.
2. `node <kit>/scripts/render-backlog.js` exits 0 if `roadmap.md` changed.
3. No remaining link or path in `docs/`, `AGENTS.md` or `README.md` points at a moved or deleted file, apart from history inside `docs/archive/` and `Outcome:` lines.
