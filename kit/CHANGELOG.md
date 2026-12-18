# Changelog

All notable changes to this kit are recorded here. Newest entry first.
Each entry notes what changed, which file(s), and what round or discussion prompted it.

---
<!-- insert new changelog below this comment -->
## [Unreleased]

**Summary:** Handover guide: plain paths, tables without blank lines, unit-scoped open decisions, untracked-file rule

- **`kit/guides/session-handover.md`** — paths written as plain backticked text (no markdown links); no blank lines between table rows; untracked files allowed only if gitignored or listed; Open Decisions unit-scoped; Next Action names one step and one file.

---

## [0.0.69] - 2026-12-18

**Summary:** Install bundled skills where Codex and Claude Code can discover them.

- `bin/cli.js`, `kit/skills/report-kit-issue/SKILL.md`, and the install docs cover `.agents/skills/` and Claude Code links. `--force` migrates older installs. Prompt: install the two bundled skills in `.agents` like the optional skills.

---

---

## [0.0.68] - 2026-12-14

**Summary:** Easier-to-find docs and faster CraftKit setup

---

---

## [0.0.67] - 2026-12-13

**Summary:** One command updates every repo that uses the kit

**Summary:** One command updates every repo that has the kit: `--update-all` (with `--dry-run`) and `--scan <dir>` · multi-repo upgrade request

- **`bin/registry.js`** (new), **`bin/cli.js`** — installs are recorded in `~/.craft-kit/installs.json`; `--update-all` re-runs `--force --skip-setup` per repo (both kits), `--scan <dir>` records older installs. **`kit-lite/START.md`** Upgrade notes it; docs-site, README and `AGENTS.md` updated.
- **`tests/update-all.test.mjs`**, **`tests/isolate-home.mjs`** — new tests; existing suites no longer touch the real home folder.

---

---

## [0.0.66] - 2026-12-12

**Summary:** The conversation audit now also records Codex sessions

**Summary:** Audit also records Codex sessions (auto-detected; `--codex` forces, `--no-codex` skips) and no longer depends on Claude-only environment · audit for Codex

- **`kit/audit/record.js`**, **`kit-lite/audit/record.js`** — project root comes from `CLAUDE_PROJECT_DIR`, else the payload `cwd` walked up to `.git` / `docs/audit`; lock wait cut to ~0.3s (Codex gives `SessionEnd` 1s).
- **`bin/cli.js`**, **`bin/lite.js`** — `.codex/hooks.json` is written when `.codex/` or `~/.codex` exists (or with `--codex`; `--no-codex` skips) (one string command valid in sh and PowerShell, checked on Windows); review once with `/hooks`; `--no-audit` wins.
- **`kit-lite/step-1-setup.md`**, **`kit/phase-audit-backfill.md`** — Codex notes; the audit is no longer "Claude Code only".

---

---

## [0.0.65] - 2026-12-06

**Summary:** Full kit audit recording · report-kit-issue audit scan

**Summary:** The full kit records the conversation like lite, and `report-kit-issue` scans it for kit problems · audit for the full kit

- **`kit/audit/record.js`** — recorder; tag is `[audit] workflow=… step=0-8 gate=… kind=…`.
- **`bin/cli.js`** — full install wires the hooks and the `docs/audit/` ignore entry; `--no-audit` now applies to both kits.
- **`kit/guides/conventions-detail.md`**, **`kit/phase-audit-backfill.md`** (upgrade row 9) — the workflow block asks for the tag line.
- **`kit/skills/report-kit-issue/SKILL.md`** — Step 1b audit scan: reads only unscanned bytes, skips fingerprints already reported or dismissed (ledger `docs/audit/.scanned.json`), 5 files per run.

---

---

## [0.0.64] - 2026-12-05

**Summary:** Cleanup works on full-kit projects that shipped outside Step 7 · /craft-kit-cleanup test round on a real full-kit project

**Summary:** Cleanup works on full-kit projects that shipped outside Step 7 · `/craft-kit-cleanup` test round on a real full-kit project

- **`kit/skills/craft-kit-cleanup/full.md`** — stale tables and stale handover; plan `Impact merged` gate; link rules after move or delete; older sections without `Outcome:`; known-issue, diagram by-product and `e2e-runs/` rules (large files offered).
- **`kit/skills/craft-kit-cleanup/SKILL.md`** — rules file may free a stale handover and add `Outcome:` lines or path rewrites to the table.
- **`kit/phase-log-collapse.md`** — a unit the backlog has shipped (its commits in the base branch) is collapsible; `## Step …` sections move with their unit.
- **`kit/scripts/lint-docs.js`** — same two rules in the growth warnings.
- **`kit/steps/phase-2/p2-07-ship.md`** — deletes the shipped unit's `docs/handover.md`.
- **`kit/phase-ship-checklist-backfill.md`** — never cites `docs/handover.md`; cleanup also asks about squash-merged branches and names the bug-fix commit search.

---

---

## [0.0.63] - 2026-12-04

**Summary:** Less document buildup: new /craft-kit-cleanup skill, fixed lite NOTES shape, finished units collapse

**Summary:** Less document buildup: finished units collapse to one line, new `/craft-kit-cleanup` skill for both kits · document cleanup review

- **`kit/steps/phase-2/p2-07-ship.md`** — session unit becomes heading + `Outcome:` line (no archive copy); routine `intake.md` deleted; `fixed` known issues move to `docs/archive/`.
- **`kit/phase-maintenance.md`, `phase-bug-fix.md`** — each collapses its own session-log section when the unit finishes.
- **`kit/session-logging.md`, `orchestrator-conventions.md`** (rule 18) — a collapsed section is finished; a new cycle adds a table under it.
- **`kit/phase-log-collapse.md`, `phase-upgrade.md`** (row 6) — also shrinks older table stubs.
- **`kit/scripts/lint-docs.js`, `templates/known-issues.md`, `p2-04-review.md`** — messages and known-issue ID rule.
- **`kit-lite/step-6-ship.md`** — an existing `README.md` is updated, not rewritten; `docs/NOTES.md` keeps one `Plan:` line.
- **`kit-lite/START.md`** (new Notes section), **`templates/NOTES.md`, steps 4–6** — NOTES has five sections, no per-feature or log sections; waivers, overrides and security decisions are never dropped.
- **`kit/skills/craft-kit-cleanup/`** — new user-invoked skill (`SKILL.md`, `full.md`, `lite.md`): scan, list, approve, then shorten, archive or delete.
- **`docs-site/`, `AGENTS.md`, `tests/`** — install docs, skill list test and lint fixture.

---

---

## [0.0.62] - 2026-11-29

**Summary:** Lite kit: adopt existing projects, Tweak path, upgrade steps, audit tags, language and feature-ID safety

**Summary:** Lite kit: adopt existing projects, Tweak path, upgrade steps, audit tags, language and feature-ID safety · issues #100, #101, #102

- **`kit-lite/adopt.md`, `START.md`** — Detect "Existing code" branch: a subagent surveys the code, asks only the gaps, writes an approved `docs/BRIEF.md` of what exists and `docs/NOTES.md` `complete`.
- **`kit-lite/START.md`** (#100) — Detect "Tweak" for small changes inside a feature (no new ID, no plan, one amendment line, one commit); new `## Upgrade` section (version file, `--lite --force`, what is overwritten, commit first). `step-2-spec.md` points to Tweak.
- **`kit-lite/START.md`, `templates/BRIEF.md`, `step-1-setup.md`, `adopt.md`** (#101) — `Reply language` line in the brief, read at every start and passed to subagents (rule 9); rule 11: next feature ID taken from the fetched base and open `feature/*` briefs.
- **`kit-lite/step-6-ship.md`** (#101) — new item 6 "Sync with the base": merge the base first, keep both sides in docs, check every feature row, spec section and amendment survived.
- **`bin/lite.js`, `kit-lite/audit/record.js`, `step-5-verify.md`** (#102) — tag is `step=<0-6>` (0 = off-workflow), fixed `kind` list, `gate=hard` only when asking approval; session end also counts `Off-list tags`.
- **`docs-site/guides/lite-kit.md`**, **`tests/kit-lite.test.mjs`** — guide and tests updated.

---

---

## [0.0.61] - 2026-11-27

**Summary:** Ship checklist for full and lite kits · upgrade module for existing projects

**Summary:** Ship checklist for both kits · full-kit upgrade row 8 · users kept reminding the agent about docs and changelog at Ship

- **`kit/templates/ship-checklist.md`** — new per-project checklist (Docs, Changelog and version, Config and env, Data/migrations, Tests and CI, Tracking, PR/release); items carry an applies-when condition, evidence and source.
- **`kit/steps/phase-2/p2-07-ship.md`** — Ship reads `docs/ship-checklist.md`, reports each item `pass | fixed | n/a | blocked` with evidence, and asks only on an unmet item or a missing checklist (Gate stays `none`).
- **`kit/phase-ship-checklist-backfill.md`, `kit/phase-upgrade.md`** — new one-time module and registry row 8: scan the project, propose the checklist, one review.
- **`kit-lite/step-6-ship.md`, `START.md`, `templates/SHIP-CHECKLIST.md`** — Step 6 builds `docs/SHIP-CHECKLIST.md` on first run if missing and stops on unmet items; no remote makes PR items `n/a`.
- **`docs-site/`** (config, summaries, templates reference, phase-2-build, lite-kit, existing-projects guides), **`README.md`**, **`AGENTS.md`**, **`tests/`** — page, module and template registered; guides describe the checklist.

---

---

## [0.0.60] - 2026-11-24

**Summary:** Lite kit fixes for issues 91-94 · audit recorder works in ESM projects · safer ship step

**Summary:** Lite kit: fixes for the open lite issues (#91–#94): audit recorder in ESM projects, Setup hook check, spec data needs and amendments, agent choice, review gate, safer ship, user rules first

- **`kit-lite/audit/package.json`** — new, `"type": "commonjs"`: `record.js` runs in `"type": "module"` projects (#91).
- **`kit-lite/step-1-setup.md`** — checks the three hooks and smoke-tests the recorder before the questions (#91).
- **`kit-lite/step-2-spec.md`, `step-3-plan.md`, `templates/SPEC.md`, `templates/PLAN.md`** — `Needs data` per feature, `needs:` per task, amendment format (#92).
- **`kit-lite/step-4-build.md`, `step-5-verify.md`** — best-fitting agent; review verdict required at the gate; clean-start definition; report scales with criteria; audit tag check (#91, #92, #94).
- **`kit-lite/step-6-ship.md`** — plan commit recorded before deletion; landing commands with checks, no `git branch -M` (#93).
- **`kit-lite/START.md`** — the user's own instructions take precedence over the kit rules (#94).
- **`docs-site/guides/lite-kit.md`**, **`tests/kit-lite.test.mjs`** — audit notes; ESM-host recorder test.

---

---

## [0.0.59] - 2026-11-24

**Summary:** report-kit-issue merge and many-findings flow · install docs list the kit skill

**Summary:** report-kit-issue: mixed labels, merge, many findings · install docs list the skill

- **`kit/skills/report-kit-issue/SKILL.md`** — both labels for bug + feature; new 5a merge and 6b many-findings flows; version paths fixed.
- **`docs-site/`** (getting-started, guides/lite-kit, reference/required-skills) — install tables list the kit skill and `.craft-kit-skills.json`.
- **`tests/docs-site.test.mjs`** — every shipped kit skill must be named in the install docs.
- **`AGENTS.md`** — key directories row for `kit/skills/`.

---

---

## [0.0.58] - 2026-11-24

**Summary:** report-kit-issue skill · issue comments on release · PR issue-link check

**Summary:** Kit skill `report-kit-issue` installed into `.claude/skills/` for reporting kit issues

- **`kit/skills/report-kit-issue/SKILL.md`** — new: files a `kit-issue` GitHub issue on KhoaLy2003/craft-kit after a scope check, read-only context gathering, redaction and explicit approval; duplicate search; `gh` fallback to the form link.
- **`bin/cli.js`** — `kit/skills/` is copied to `<project>/.claude/skills/` (not into the kit folder), listed in `.craft-kit-skills.json`; `--force` removes stale skills only inside the project root. Full and lite kits.
- **`tests/cli.test.mjs`**, **`tests/kit-lite.test.mjs`** — skill install, stale removal and path-guard tests.
- **`.github/ISSUE_TEMPLATE/kit-issue.yml`** — new issue form (not part of `kit/`).

---

---

## [0.0.57] - 2026-11-23

**Summary:** Lite kit: six hard-gated steps following Phase 2

**Summary:** Lite kit follows the Phase 2 shape: six hard-gated steps, with subagent / new-session context management

- **`kit-lite/`** — Idea/Build/Wrap-up replaced by Setup, Spec, Plan, Build, Verify, Ship (`step-1-setup.md` … `step-6-ship.md`), every gate `hard`; new `SPEC.md` and `PLAN.md` templates; `BRIEF.md` and `NOTES.md` extended. Prompt: follow Phase 2 without Phase 1's outputs.
- **Setup** has no question cap: one question per message until nothing is a guess; the brief is the approved playback. Subagents draft Spec and Plan and implement Build; a fresh subagent reviews against the spec; Verify marks each criterion PASS/FAIL/BLOCKED, then a manual check.
- **`START.md` → Context:** per step, subagent or new session; checkpoint offers after Setup and Build, or after 3 steps in one session; `docs/NOTES.md` is the only handover (no `handover.md`).
- **`bin/lite.js`** — audit tag is `step=<1-6>`; the workflow block says no code before brief, spec and plan are approved; kit detection accepts `step-1-setup.md` and the old `step-1-idea.md`.
- **Docs and tests** — `docs-site/guides/lite-kit.md`, `index.md`, `getting-started.md`, `AGENTS.md`; `tests/kit-lite.test.mjs` checks six hard steps and templates.

---

---

## [0.0.56] - 2026-11-20

**Summary:** Ship deletes the unit's plan.md; Upgrade removes plans of shipped units

**Summary:** Ship deletes the unit's `plan.md`; Upgrade removes plans of already shipped units

- **`steps/phase-2/p2-07-ship.md`**, **`templates/plan.md`**, **`steps/phase-2/p2-04-review.md`** — Step 7 deletes the unit's `plan.md` in the collapse commit (Architecture Impact is already merged; specs unchanged); Review passes gap tasks straight to the dispatch when the plan is gone.
- **`phase-upgrade.md`** — registry row 7 plus an inline procedure: lists plans of shipped units, flags unmerged Architecture Impact items, deletes on one hard gate.

---

---

## [0.0.55] - 2026-11-18

**Summary:** Handover proposes AGENTS.md / CLAUDE.md additions

**Summary:** Handover reviews the session for lasting rules to add to `AGENTS.md` / `CLAUDE.md`

- **`guides/session-handover.md`** — new Context Review section: the session is scanned for corrections, commands and pitfalls; up to 5 tagged proposals, written to `AGENTS.md` / `CLAUDE.md` only with explicit permission (creates `AGENTS.md` if neither exists); deferrals go to Open Decisions.
- Repo only: `docs-site/guides/resuming-a-session.md` mentions the review.

---

---

## [0.0.54] - 2026-11-13

**Summary:** Phase 2 Plan picks the best installed skills and agents per task · hard gate before Implement

**Summary:** Phase 2 Plan discovers the installed skills and agents, picks the best fit per task, and waits for approval before Step 3

- **`kit/steps/phase-2/p2-02-plan.md`** — Gate `soft` → `hard` (D1 agent and skill assignments, D2 parallel groups); Rule 1 inventories the installed skills and agents; the gate summary lists choices and rejected candidates.
- **`kit/steps/phase-2/p2-02-plan.md`**, **`kit/templates/plan.md`** — task fields capped at one line of 300 characters; no preamble or extra sections (prompt: cloned test plans with 900–1175-character lines).
- **`kit/task-agent-rubric.md`** — discovery (context lists, else skill and agent folders), per-task choice with a reason, the three old rows kept as required rows, and the `general-purpose` role resolved per harness instead of a hardcoded `task`.
- **`kit/templates/plan.md`**, **`kit/steps/phase-2/p2-03-implement.md`** — `Specialist:` on every task and a `## Skills and Agents` table; Step 3 falls back to general-purpose when a named agent or skill is missing.
- **`kit/phase-2.md`**, **`AGENTS.md`**, **`docs-site/reference/required-skills.md`** — Step 2 shown as hard; `Hard gates:` list, agent-routing text and the agents page updated.

---

---

## [0.0.53] - 2026-11-12

**Summary:** Phase 1 starts from any documents · product shape decided first · steps skipped by recorded fact

### Changed

- **Phase 1 decides the product shape first and skips steps by recorded fact, not by exception.** Prompted by a discussion of using the kit for a Python AI project: the kit assumed a visual interface and a JS/TS stack, recorded a mandated language as a non-binding "preliminary signal", and fixed the platform only at Step 6, after Steps 2–5 had run.
  - **`kit/steps/phase-1/p1-01-ideation.md`**, **`kit/templates/01-idea-brief.md`** — Step 1 now asks four closed shape questions (interface, platform, language/runtime, environment limits; each may be `open`; no frameworks, databases or vendors are proposed) and writes a Product Shape section (`Visual interface: yes | no` derived from the interface answer). It then derives a Process Plan: a `keep` / `skip` / `adapt` row with a reason for every Step 2–8, from each step's `Skip when` line. **Gate `soft` → `hard`**, since the plan waives later gates. Idea-brief sections after Known Constraints moved down (Product Shape is 6, Process Plan 7, Open Questions 8; see the intake entry below for 9–11).
  - **`kit/resource/step-specification-template.md`** — new optional `Skip when` Overview bullet.
  - **`kit/steps/phase-1/p1-03-prototype-design.md`** — never skipped; with `Visual interface: no` it runs in non-visual form (example requests, transcripts or sample input/output instead of screens) and Phases B and C (`DESIGN.md`, `docs/preview/`) are skipped. The platform acknowledgment reads Product Shape instead of Known Constraints.
  - **`kit/steps/phase-1/p1-05-screen-design.md`** — `Skip when: Visual interface: no`.
  - **`kit/phase-1-bootstrap.md`** — Step 1 gate `hard`; notes and a Process Plan paragraph; flow diagram updated.
  - **`kit/steps/phase-1/p1-06-architecture.md`**, **`kit/stack-catalog.md`**, **`kit/templates/06-architecture.md`**, **`kit/steps/phase-1/p1-08-scaffold.md`** — the stack must satisfy the Product Shape; a mandated language or non-web platform removes the baseline as default; a stack outside the catalog records its toolchain (`Decision → Toolchain`), which the Step 8 pre-flight reads.
  - **`kit/templates/06c-flows.md`** — with no visual interface a "screen" is an entry point (API operation, command, job).
  - **`kit/phase-2.md`**, **`kit/steps/phase-2/p2-01-spec.md`**, **`kit/steps/phase-2/p2-03-implement.md`**, **`kit/templates/spec.md`**, `04`/`06`/`07` templates — `docs/DESIGN.md` is required only when the product has a visual interface; the spec has a no-visual-interface mode. This also resolves a contradiction: Adopt already allowed `skipped (no UI)` but the Phase 2 prerequisites required `DESIGN.md`.
  - **Existing projects:** no migration module. A project whose idea brief has no Product Shape is treated as visual exactly when `docs/DESIGN.md` exists (`phase-2.md` Prerequisites).
- **Step 1 accepts whatever the user supplies; the kickoff form is optional.** Prompted by the question of users who share their own documents instead of filling the template. Before, the trigger was a template-shaped file plus a declared `Mode: idea | requirements`, with sources limited to `docs/requirements/` in markdown, CSV or JSON, and nothing checked that every document was read.
  - **`kit/steps/phase-1/p1-01-ideation.md`** — Trigger and Inputs accept files or folders at any path, pasted text, attachments, ticket exports, URLs, the kickoff form, or nothing. Rule 7 is now a generic **Intake**: collect (outside-repo sources copied to `docs/requirements/`, originals untouched; secrets, binaries and very large files referenced by path), inventory (type, readable yes/partly/no, role; an unreadable source is reported and never guessed), extract the intake facts with locators or `missing`, ask only about gaps and conflicts, and a **coverage check** so no source is silently dropped. No mode is declared: Provenance is `requirements` whenever any source exists, otherwise `conversation`. Market Research honours a run/skip stated in any source and defaults to skip when sources were supplied.
  - **`kit/templates/01-idea-brief.md`** — new Source Inventory (section 9; Source Trace is 10, Gaps and conflicts 11, replacing the "requirements mode only" wording), a `Project name` field, and `Based on` lists the kickoff and sources only if they exist.
  - **`kit/templates/phase-1-kickoff.md`** — marked optional; the "Source Mode" section is replaced by a free-form "Your Documents" section.
  - **`kit/START.md`** — route 2 no longer requires "no `docs/`" (which contradicted the kickoff living in `docs/`) and asks for documents in any format instead of setting a mode.
  - **`kit/phase-1-bootstrap.md`**, **`p1-02`**, **`p1-04`**, **`p1-07`**, **`p1-08`** — no step depends on the kickoff any more: the Step 2 trigger, the `[Src: …]` tags (keyed on Provenance), the base-branch lookup, the closeout checklist and the Phase 2 handoff project name (now `Project name` in the idea brief).
  - **`bin/cli.js`**, README, docs-site — quick-start and getting-started wording; Step 1 now counted as a fifth hard gate in the docs.

---

---

## [0.0.52] - 2026-11-11

**Summary:** Lite kit for small personal projects (--lite) · one kit per project · conversation audit

### Added

- **Lite kit** (`kit-lite/`, installed with `npx github:KhoaLy2003/craft-kit --lite`). A separate, much lighter workflow for small personal and practice projects: three steps (Idea with one hard gate, Build slice by slice, Wrap-up), `docs/BRIEF.md` and `docs/NOTES.md` instead of the full document set. It ships in the same release and version as this kit but is installed and updated on its own: `--lite` never touches `kit/`, and a normal install or `--force` never touches `kit-lite/`.
  - **Auto-start:** `--lite` writes a marked `## Workflow (craft-kit-lite)` block into `CLAUDE.md` (and `AGENTS.md` if it exists), so a first message such as "I want to build ..." starts the workflow. It warns when this kit's `## Workflow (craft-kit)` block is also present. `--no-hook` skips the block.
  - **Conversation audit (Claude Code):** hooks in `.claude/settings.json` run `kit-lite/audit/record.js`, which writes each user prompt and the final assistant reply (both quoted, so pasted text cannot forge a record; the reply carries an `[audit]` tag line, read from its last line) to `docs/audit/<date>-<session>.md`, git-ignored. Hooks use exec form (`command: node`, `args` with `${CLAUDE_PROJECT_DIR}`), which does not depend on the hook shell, and the recorder serialises its writes and logs failures to `docs/audit/.errors.log`. The `[audit]` instruction goes into `CLAUDE.md` only when the hooks were written. `--no-audit` skips the hooks.
  - **Project root:** `--lite` requires the kit folder directly under the working directory; a nested target is rejected before anything is written. Kit detection scans the working directory, not the target's parent.
  - **Installer:** the upgrade hint and error messages name `--lite`, so following them updates the right kit.
  - **One kit per project:** `--lite` is refused in a project that already has the full kit, and the full install is refused where the lite kit is installed (also with `--force`); updating the same kit still works. The error names what was found and how to switch.

---

---

## [0.0.51] - 2026-11-09

### Added

- **Docs viewer.** `scripts/view-docs.js` shows a project's `docs/` folder as a VitePress website. `node kit/scripts/view-docs.js` runs a dev server that follows changes in `docs/`; `--build [--out DIR] [--base /path/]` writes a static site. It is read-only: `docs/` is mirrored into `~/.craft-kit/viewer/sites/<project>-<hash>/` (override with `CRAFT_KIT_HOME`), and dotfiles, JSON files and non-web file types are never copied. VitePress and Mermaid are installed once into `~/.craft-kit/viewer/` (the only network use); the theme and config in `kit/viewer/` are synced on every run, so a kit update reaches the viewer immediately.
  - **Navigation:** sidebar by document group; Specs and the Archive nest by folder, with feature folders named from `docs/backlog.json` (`F16 Audit trail…`), screens grouped under each feature, and `Spec` / `Plan` leaves. Titles that are only a file name (`# architecture.md`) show a readable name; same-title documents are named from their file.
  - **Reading:** a wider column (about 850 px at 1440 px, plus a `Wide view` toggle for the full width), tables that wrap text and scroll inside their own box with a fade on the overflowing side, a status badge with the document's own Metadata section folded away, lint findings per page, and a not-found page that says what happened.
  - **Generated pages:** Overview, Documents (`Based on` links resolve to documents in subfolders), Backlog board, and Artifacts (folders collapsed; files open inside the viewer so navigation stays on screen, images too).
  - **Diagrams:** Mermaid is drawn in place, with an `Expand` button that shows a wide diagram at natural size.
  - **Test output:** machine-written test-run files (Playwright `playwright-report/`, `test-results/`, and `*-report/` / `*-artifacts/` under `e2e-runs/`) stay reachable but are kept out of the sidebar and lists; hand-written folders such as `bug-report/` are shown.
  - **Safety:** `--build --out` refuses the project, `docs/`, the viewer folders, the current directory (or a parent of any), and a non-empty folder that is not a previous static site. HTML in documents is sanitised (`{{ }}` never evaluated, event handlers, Vue directives and `javascript:` URLs dropped); fenced code and front matter are never rewritten.
- **`scripts/docs-index.js`** scans `docs/` into one JSON index (documents, status headers, `Based on` links, backlog summary, lint findings; `schema: 1`). The viewer reads only this index, so other tools can consume it.
- **`bin/cli.js`** quick start lists the viewer. No document migration is needed: the viewer reads existing documents, and a document without a `Status` header simply shows no badge.
- Repo only: `tests/view-docs.test.mjs` (index, mirror, update path from an older install; an opt-in real build with `CRAFT_KIT_VIEWER_BUILD=1`), `README.md`, `AGENTS.md`, docs-site guide.

---

---

## [0.0.50] - 2026-11-07

**Summary:** Admin site is one checklist under Maintenance · stricter backlog dependency check

### Changed

- **Admin site is one checklist, not a phase.** `kit/phase-admin.md` is removed. Its Blueprint (stack, module registry, guard, RBAC, audit record, token, screen contracts), Shell checkpoint and security review are now the single file **`guides/admin-checklist.md`**, kept generic enough for any stack. Admin features run through **`phase-maintenance.md`** intake (new `Admin:` field in `intake.md`; the checklist is added to `Based on`) and then Phase 2. The admin session log (`docs/admin-session.md`) is gone; the feature's Maintenance section carries it.
- **`scripts/render-backlog.js`** rejects a feature that is `in-progress` or `shipped` while a `depends_on` feature is not `shipped`. Admin modules depend on the `Admin Shell` feature, so they cannot start before it ships. **`phase-maintenance.md`** Step 3 prints no Phase 2 prompt while a dependency is unshipped.
- **`steps/phase-1/p1-04-roadmap.md`** and `templates/04-roadmap.md` point the Admin Site hint at the checklist.
- Repo only: `README.md`, `AGENTS.md`, `START.md`, `bin/cli.js` quick-start and the docs-site admin pages point to the Maintenance flow.

---

---

## [0.0.49] - 2026-11-07

**Summary:** Leaner Adopt (7 steps) · Evolving Specs folded into Maintenance · docs-site cleanup

### Changed

- **`phase-adopt.md`** condensed 13.7K to 10.9K characters (~20%); 9 steps become 7: MODELS.md folds into Step 5 (Backfill modules and MODELS.md) and AGENTS.md into Step 7 (Closeout). Gates (Steps 2, 3, 4), the "defaults" rule and all other rules are unchanged. The Steps table lost its Output column, the Step 9 checklist merged into Completion criteria, Step 4 lists only Adopt-specific backlog rules (field values come from `render-backlog.js` and `templates/backlog.json`), Limitations lost items repeated elsewhere. Handover seams are now after Steps 2, 3, 4 and 6; `orchestrator-conventions.md`, `guides/conventions-detail.md` and `guides/session-handover.md` use the new numbers.
- **`guides/evolving-specs.md`** removed (5.3K). Its working rule, a changed shipped feature is a new backlog entry whose name chooses a new spec or an in-place edit of the original, now lives in **`phase-maintenance.md`** Step 1; **`guides/change-control.md`** points there. The Ship rule that asked once how specs evolve and wrote a `Spec Evolution` section into the constitution is removed (nothing read that section), with its exemptions in **`p2-07-ship.md`**, **`templates/07-constitution.md`** and **`steps/phase-1/p1-07-constitution.md`**. Constitutions that already have the section stay valid. Repo only: `README.md`, `AGENTS.md`, docs-site index and `config.ts` drop the page.
- Repo only: docs-site page *Adding a Single Feature* removed (the Maintenance workflow page replaces it; it omitted the roadmap release block and the fit check). `README.md`, `fixing-a-bug.md`, `phase-2-build.md` and `config.ts` point to Maintenance; `getting-started.md` no longer names the retired `phase-roadmap-migrate.md`.

---

---

## [0.0.48] - 2026-11-07

**Summary:** Maintenance workflow replaces Phase 3 Iterate

### Changed

- **Phase 3 Iterate is replaced by Maintenance** (`phase-maintenance.md`, one file, 3 steps). Step 1 asks whether to add a feature or fix a bug. A bug prints the `phase-bug-fix.md` prompt. A feature goes through Intake (one round of questions, fit check against architecture, constitution, data model, flows and `DESIGN.md`; writes `docs/specs/<feature-slug>/intake.md`; hard gate only when the feature does not fit) and Register (append-only release and feature in `docs/backlog.json`, release block in `docs/roadmap.md`, scope `feature`), then hands off to Phase 2. One feature per run; session log `docs/maintenance-session.md`.
- Removed with Phase 3: `phase-3-iterate.md`, `steps/phase-3/*`, the wave design (`docs/iterations/<release>/design.md`, Shared Surface, Amendment log, Work Packages, Feature slices), Closeout, and the Phase 2 text that consumed them. `START.md`, Adopt, `session-logging.md`, `change-control.md`, `session-handover.md` and Phase 2 references now point to Maintenance. Existing projects with `docs/phase-3-session.md` keep it as history; new work logs to `docs/maintenance-session.md`.
- Repo only: `kit-consistency.test.mjs` and `measure-reading-set.mjs` drop Phase 3; `AGENTS.md`, `README.md` and the docs site name Maintenance.

---

---

## [0.0.47] - 2026-11-06

**Summary:** Cheaper agent reading cost · Phase 3 split into step files · Admin in one file · docs-site overhaul

Token-cost release: the files an agent re-reads each step are shorter, long detail moved to on-demand guides. No gate or rule changes unless noted.

### Changed

- **`orchestrator-conventions.md`** 14.3K → 11.5K. Rules 9, 10, 11, 18 keep their core sentence; detail and the Project workflow block moved to new **`guides/conventions-detail.md`**. Rule numbers unchanged.
- **Phase 3** is split like Phases 1 and 2: `phase-3-iterate.md` 21.3K → 4.8K, plus **`steps/phase-3/p3-01-discover.md`** … **`p3-05-closeout.md`**.
- **Phase 2 steps** (`p2-01-spec`, `p2-02-plan`, `p2-04-review`, `p2-05-e2e`, `p2-07-ship`) rewritten as numbered procedures and tables; output skeletons moved to new **`templates/spec.md`**, **`templates/plan.md`** and `e2e-tests.md`. The "add one known feature to a finished release" recipe moved to `guides/phase-2-feature-scope.md`. `phase-2.md` Docs preflight and Entry guard are lists.
- **Admin** is one file: `guides/admin-blueprint.md` and `templates/admin-scope.md` are removed and folded into `phase-admin.md`. The fixed admin stack is replaced by constraints (project's own stack, no database, proxy-held httpOnly token, `/api/admin/*` only), which also resolves the conflict with `stack-catalog.md` D3. Added `GET /api/admin/dashboard`. Steps, gates and security checks unchanged.
- **`phase-roadmap-migrate.md`** retired; `phase-upgrade.md` row 1 points to release v0.0.46, and Adopt Step 4 states the backlog conventions itself. The backfill modules and `phase-log-collapse.md` lost repeated Transition and completion text; `phase-upgrade.md` now states "Done means" once and a Retired row is never run automatically.
- **`design-reference.md`**: the 23.6K sample `DESIGN.md` is human-only; agents are told not to read it (also `p1-03`, `03c-design-system.md`).
- **`orchestrator-conventions.md`**, `task-agent-rubric.md`, `stack-catalog.md`, `session-logging.md`: notice linking the docs page *What to Say to the AI*. `phase-1-bootstrap.md` points to *Skills & Agents*.
- Repo only: `tests/measure-reading-set.mjs` reports worst case and read-once and covers Phase 3; `AGENTS.md` 19.9K → 16.0K, `README.md` 14.4K → 9.0K; docs-site gets Phase 3 step pages and summaries.

---

---

## [0.0.46] - 2026-11-04

**Summary:** Resume any workflow in a new session; handover checkpoints in every workflow

### Changed

- **`orchestrator-conventions.md`** — new rule 18 (resume on re-entry: first step not `complete` or `skipped`; `draft` artifact resumes and re-presents the gate; approved artifact with a lagging log is marked complete) and rule 19 (session checkpoint offered at every workflow's seams). Prompted by an audit of mid-phase exits: only Phase 2 Step 1 had skip detection, and Phase 1, 3, admin and adopt never referenced the handover guide.
- **`START.md`** — the Resume row now fires on any `docs/*-session.md` with an unfinished step (not only `in progress`), covers a `draft` next artifact, and prints the resume prompt. Previously a Phase 1 project left after a cleared gate matched no row, or misrouted to Adopt.
- **`phase-1-bootstrap.md`**, **`phase-2.md`**, **`phase-3-iterate.md`**, **`phase-bug-fix.md`**, **`phase-admin.md`**, **`phase-adopt.md`** — each has a resume and handover paragraph (Phase 2: Run State and Handover) naming its unit, draft-artifact case and seams.
- **`guides/session-handover.md`** — Adopt added as a phase with seams (after Steps 2, 3, 4 and 8) and to the no-commit exception shared with Phase 1.
- **`docs-site/guides/resuming-a-session.md`** — documents the no-handover path (`Start using kit/START.md.`).

---

---

## [0.0.45] - 2026-11-03

**Summary:** Shipped units collapse at Ship; growth lint; Log Collapse upgrade module

### Changed

- **`steps/phase-2/p2-07-ship.md`**, **`session-logging.md`** — Ship collapses the shipped unit (section 4, step 4): its session-log section and its E2E block and Run Log rows move unchanged to `docs/archive/phase-2-session/<slug>.md` and `docs/archive/e2e/<slug>.md`, leaving a steps table with path-only Output cells and one `Outcome:` line. Archiving is mandatory, not optional. CI status is reported to the user, no longer written to the log. Session-log Output cells are paths only; incidents get a destination (evidence folder or `docs/known-issues.md`). Prompted by LifeAtlas feedback: after 9 features the session log and E2E doc were about 200 KB.
- **`templates/e2e-tests.md`**, **`steps/phase-2/p2-05-e2e.md`** — Section 3 gains an `Evidence` column (a path, never prose); Test Case is one line; Run Log rows are one line of about 200 characters, with findings and incidents going to the evidence folder or `docs/known-issues.md`; E2E works from the current feature's block and restores an archived block when a shipped feature's cases re-run.
- **`scripts/lint-docs.js`** — warning-only growth checks, scanned by name in `docs/phase-2-session.md` (no Status header, so the header lint skips it) and `docs/E2E-TESTS.md`: file over 20 KB, lines over 400 characters, a unit over 5 notes, a shipped unit not collapsed, a Run Log row over 300 characters. Exit code is unchanged.
- **`phase-log-collapse.md`** (new), **`phase-upgrade.md`** registry row #6 — one-time module that archives the shipped units already in an existing project's session log and E2E doc, with a hard review gate and a verbatim-archive check. Existing projects get it through `kit/phase-upgrade.md`; lint-docs reporting a not-collapsed shipped unit is the detection condition.

---

---

## [0.0.44] - 2026-11-02

**Summary:** Leaner plans, specs and logs; base branch and known-issues records; backlog and lint noise cut

### Changed

- **`steps/phase-2/p2-02-plan.md`** — no code in the plan (signatures only, at most 12 lines per task; code is written at Step 3); the plan cites AC IDs and holds the technical decisions (file/class names, migration versions).
- **`steps/phase-2/p2-01-spec.md`** — no file, class, or migration names; size target (about 8 KB / 15 ACs for an M feature); no decisions table.
- **`templates/e2e-tests.md`**, **`steps/phase-2/p2-05-e2e.md`** — Section 3 rows carry the AC ID and a short label instead of the copied criterion text.
- **`session-logging.md`** — notes capped (one line, about 5 per unit), a per-decision-type destination table, shipped units collapsed or archived, resume reads only the current unit. **`guides/session-handover.md`** — the capture checklist reads only the current unit's log section.
- **`steps/phase-2/p2-01-spec.md`**, **`p2-02-plan.md`**, **`p2-07-ship.md`**, **`guides/evolving-specs.md`**, **`guides/diagrams.md`**, **`steps/phase-1/p1-05-screen-design.md`** — Data & Flow Impact and Architecture Impact stay in the spec and plan; Ship's new Impact merge applies them to `data-model.md`, `flows.md` and `architecture.md` once per cycle. Env vars still go to `ENV_SETUP.md` / `.env.example` at Plan. HTML diagrams re-render only on request. Plan and Review read the data model as amended by the spec's impact section.
- **`steps/phase-2/p2-04-review.md`**, **`p2-05-e2e.md`**, **`p2-07-ship.md`** — Review fixes critical and important findings only; minor findings are logged and listed in the PR's Known limitations; size S features get one round; the E2E fix-diff re-check is a reviewer dispatch only above about 30 lines or on security-sensitive code.
- **`orchestrator-conventions.md`**, **`steps/phase-2/p2-05-e2e.md`** — new rule 15 (dispatch failure): every dispatch ends with a `REPORT:` line; retry once, then offer inline or pause; inline work keeps the step's guarantees.
- **`steps/phase-2/p2-07-ship.md`** — CI trigger check: workflow `on:` triggers are compared with the PR base before pushing, and a mismatch is reported once and logged as `not-checked` with the reason.
- **`phase-2.md`**, **`START.md`**, **`orchestrator-conventions.md`** (rule 10), **`scripts/lint-docs.js`** — optional `acknowledged_version` in `docs/.craft-kit.json`: the version warning is shown once, then silent until the installed version changes; lint validates the field.
- **`orchestrator-conventions.md`** (Gates), **`session-logging.md`** — a hard gate carries at most 3 named yes/no decisions; the step banner and log header print model tiers only when tiers map to different models.
- **`orchestrator-conventions.md`** (rule 16), **`steps/phase-2/p2-01-spec.md`**, **`p2-02-plan.md`** — skill output goes to the step's Outputs path, never a skill default such as `docs/superpowers/…`; stray files are moved and deleted; artifacts start with the metadata header and omit skill banners (`REQUIRED SUB-SKILL …`).
- **`task-agent-rubric.md`**, **`steps/phase-2/p2-02-plan.md`**, **`p2-03-implement.md`**, **`phase-admin.md`** — every task runs on `task`; a `Specialist:` line is written only when a task needs a skill (`task + design-taste-frontend`, `task + archify`). The review and "everything else" rows are gone from the routing table.
- **`phase-2.md`**, **`guides/phase-2-feature-scope.md`**, **`steps/phase-2/p2-02-plan.md`** — the two step tables merged into one; the Mid-Cycle Escape moved to the feature-scope guide, which `scope: all` reads only when an escape surfaces.
- **`scripts/render-backlog.js`**, **`phase-adopt.md`**, **`phase-roadmap-migrate.md`**, **`steps/phase-2/p2-07-ship.md`**, `README.md` — backlog events may omit `at` (undated, `source: unknown`), `source` (`live`), `by` (`orchestrator`) and `note`; defaults are filled in memory, existing files still validate, and Adopt and the migration stop writing null fields and "inferred" notes. **`orchestrator-conventions.md`** (rule 9), **`p2-07-ship.md`**, **`templates/08-scaffold-checklist.md`** — generated `docs/backlog.html` is git-ignored and no longer committed; Ship commits `backlog.json` and the roadmap table.
- **`scripts/lint-docs.js`**, **`orchestrator-conventions.md`** (rule 11), **`steps/phase-2/p2-07-ship.md`** — optional `**Reviewed against:** <date>` header line clears a stale warning once the file was re-checked; the warning names the date to set.
- **`orchestrator-conventions.md`** (Gates) — a hard gate with several decisions lists them as numbered `D1`–`D3` yes/no lines with defaults; one reply settles all, a bare "approved" accepts the defaults.
- **`guides/session-handover.md`** — every backticked path in the document is verified at bootstrap (kit files in the installed kit directory); the document stays short and links the log, spec and known issues instead of copying them.
- **`templates/known-issues.md`** (new), **`steps/phase-2/p2-04-review.md`**, **`p2-01-spec.md`**, **`p2-07-ship.md`**, **`phase-3-iterate.md`** (Step 5), **`session-logging.md`** — one `docs/known-issues.md` for minor findings and gaps that ship open; Spec reads the open rows for its area, Ship stages it, Closeout leaves no `open` row.
- **`steps/phase-2/p2-01-spec.md`** — "standard inputs" named once; the spec's `Based on` lists extras only.
- **`phase-3-iterate.md`** (Steps 3-4), **`steps/phase-2/p2-01-spec.md`**, **`p2-02-plan.md`** — `design.md` ends with a Feature slices index; Phase 2 reads only the feature's entry and the sections it lists.
- **`phase-1-bootstrap.md`**, **`phase-docs-backfill.md`**, **`phase-verification-backfill.md`**, **`phase-upgrade.md`** — no website HTML and no `docs-site/` or `kit/CHANGELOG.md` references in installed files; `tests/cli.test.mjs` fails on them.
- **`orchestrator-conventions.md`** (Project workflow block), **`phase-1/p1-08-scaffold.md`**, **`phase-adopt.md`**, **`phase-upgrade.md`** — the `AGENTS.md` / `CLAUDE.md` workflow block carries no version number (it points at `kit_version` in `docs/.craft-kit.json`); Upgrade replaces an older pinned block on approval.
- **`orchestrator-conventions.md`** (Design dispatch contract), **`phase-adopt.md`** (Step 6), **`steps/phase-2/p2-01-spec.md`**, **`p2-03-implement.md`** — `docs/DESIGN.md` is required for UI dispatches, `docs/preview/` only when it exists; Adopt builds `docs/DESIGN.md` from an existing design file when there is one.
- **`phase-upgrade.md`**, **`phase-docs-backfill.md`**, **`phase-verification-backfill.md`**, **`phase-api-backfill.md`** — shared module rules stated once; answering "defaults" at the first module gate applies to the later modules.
- **`orchestrator-conventions.md`** (new rule 17), **`templates/07-constitution.md`**, **`steps/phase-1/p1-07-constitution.md`**, **`templates/08-scaffold-checklist.md`**, **`phase-adopt.md`**, **`phase-verification-backfill.md`**, **`steps/phase-2/p2-03-implement.md`**, **`p2-07-ship.md`**, **`phase-bug-fix.md`**, **`phase-admin.md`**, **`phase-3-iterate.md`** — one `**Base branch:**` line in the constitution; branches start from it and PRs target it in every workflow; the CI row's Notes record `runs on PRs to: <branches>`, which Ship reads before re-deriving the CI trigger check.

---

---

## [0.0.43] - 2026-11-02

**Summary:** Adopt business context · component types · API Backfill module

---

---

## [0.0.42] - 2026-10-31

**Summary:** E2E run evidence and a defined closing report

### Changed

- **`steps/phase-2/p2-05-e2e.md`** — every E2E run (and re-run) saves its evidence (runner output, HTML report, failure traces/screenshots, or the request log) under `docs/e2e-runs/<date>/`, git-ignored; a new Report section defines the closing summary (counts, failures and fixes, exclusions, evidence path) and the cannot-start / still-failing variants. Completion Criteria require the evidence and Run Log.
- **`templates/e2e-tests.md`** — new Section 8 Run Log (one appended row per run, with evidence path).
- **`steps/phase-2/p2-06-manual-check.md`** — the E2E results listed before the walkthrough include the evidence path.
- **`templates/adopt-survey.md`**, **`phase-adopt.md`** — the survey gains a Business context section (description, implemented transactions, term dictionary; each labelled and sourced). Adopt Step 1 fills it and Step 4 cross-checks the inferred baseline features against it; mismatches go to the user.
- **`templates/06-architecture.md`**, **`phase-adopt.md`** — the key components table gains `Type` and `Depends on` columns; Adopt Step 2 fills them (`unknown` when not determinable from code). Prompted by a comparison with the AI-DLC reverse-engineering process.
- **`phase-api-backfill.md`**, **`templates/06d-api.md`** — new one-time module and template: reverse-engineers `docs/api.md` from code (HTTP endpoints with request/response shapes, validation rules, access; boundary-crossing internal interfaces), with a hard review gate and the `as-built` / `planned` / `undocumented` / `unknown` labels. **`phase-upgrade.md`** registry row #5; **`phase-adopt.md`** Step 5 runs it when the code exposes an API. Docs site: `config.ts` page, `reference/templates.md`, `guides/existing-projects.md`.
- **`bin/cli.js`**, `tests/cli.test.mjs` (dev only) — the post-install hint for existing projects also reports a missing `docs/api.md` (file-existence check, in step with registry row #5). **`phase-api-backfill.md`** records an `n/a` `docs/api.md` when there is no API or the user declines, so the hint and Detect stop repeating.

---

---

## [0.0.41] - 2026-10-31

**Summary:** Phase 2 routing guard · workflow block in AGENTS.md · kit scripts work in ES-module projects

**Summary:** Stop agents from coding backlog features outside Phase 2 · kit scripts work in ES-module projects

Prompted by the lifeatlas project: after Adopt and Phase 3, a fresh session given "Start to implement F15" read `design.md` and wrote code directly. It never opened `kit/phase-2.md`, because nothing in the project (`AGENTS.md`, `CLAUDE.md`, `roadmap.md`) mentioned the kit, and `kit/` is git-ignored.

### Added

- **`orchestrator-conventions.md`** — rule 14 (implementation requests run Phase 2; "implement all" means one cycle per feature under `scope: feature`) and a "Project workflow block", the `## Workflow (craft-kit)` section written into the project's `AGENTS.md` (and `CLAUDE.md`).
- **`phase-2.md`** — Entry guard: no source change before the unit's session-log section exists and its spec is `approved`. **`steps/phase-2/p2-01-spec.md`** creates that session-log section first.
- **`scripts/package.json`** — pins the kit scripts to CommonJS, so `render-backlog.js` and `lint-docs.js` run in projects whose `package.json` has `"type": "module"` (they failed with `require is not defined`).
- `tests/kit-consistency.test.mjs`, `tests/lint-docs.test.mjs` (dev only) — workflow-block contract, matching Phase 1 and Phase 3 handoffs, lint run inside an ES-module project.

### Changed

- **`steps/phase-1/p1-08-scaffold.md`**, **`phase-adopt.md`** — write the workflow block into `AGENTS.md` (Adopt: also `CLAUDE.md`, diff and approval); closeout checklists require it. Adopt's Transition now says to close the session and that every `r0-baseline` feature is `shipped`, so Phase 3 comes before Phase 2.
- **`phase-3-iterate.md`** — Step 2 replaces an "all features shipped" roadmap sentence with a pointer to the release block; Step 4 adds the Work Packages Phase 2 line, "close this session and open a new one for Phase 2", a refusal rule for in-session implementation, and a prompt template matching Phase 1's.
- **`START.md`** — intent row for "implement F-id / next feature / all pending".

---

---

## [0.0.40] - 2026-10-30

**Summary:** Lower token use · on-demand guides · audit fixes

### Changed (de-duplication)

- **Completion Criteria condensed** in `p1-01`, `p1-04`, `p1-08`, `p2-01`, `p2-02`, `p2-05`, `p2-07`: bullets that only restated a Rule are merged; every check that is new (artifact exists, user approved, command passes) is kept. `p2-01` gate summary shortened. **`templates/08-scaffold-checklist.md`**: environment, smoke-test and convention items merged and pointed at `p1-08` rule 3. No gate or rule changed.

### Changed (lazy loading)

- **`phase-2.md`**, **`phase-3-iterate.md`**, **`phase-1-bootstrap.md`**, **`steps/phase-1/p1-05-screen-design.md`**, **`p1-08-scaffold.md`** — more on-demand loading, rules unchanged: Phase 2 feature loop and parallel features to **`guides/phase-2-feature-scope.md`** (read only under `scope: feature`); Phase 3 change control to **`guides/change-control.md`**; the Phase 1 closeout checklist and Phase 2 handoff prompt moved into Step 8, their only caller; Step 5 Path B (MCP) and the manifest schema to **`guides/design-mcp.md`** (read only when the user answers "mcp"). References repointed (`p2-01`, `p2-07`, scaffold checklist template, AGENTS.md, README).
- **`orchestrator-conventions.md`** — rule 8 (Diagrams) moved to the new **`guides/diagrams.md`** and the Test account registry to the new **`guides/test-accounts.md`**; the conventions keep a one-line pointer for each. The conventions file is read on every step, so it drops from 11.2K to 7.7K characters; the two guides load only when diagrams are rendered or test accounts are touched. References in 11 kit files repointed. No rule changed.

### Changed (token trim)

- **Wording condensed, no rule, gate, rule number, heading or file contract changed.** Files: `orchestrator-conventions.md`, `phase-1-bootstrap.md`, `phase-2.md`, `phase-3-iterate.md`, `phase-adopt.md`, `phase-admin.md`, `phase-bug-fix.md`, `phase-onboarding.md`, `phase-upgrade.md`, `phase-roadmap-migrate.md` (+ the boilerplate line in the three other upgrade modules), `stack-catalog.md`, and steps `p1-01` to `p1-06`, `p1-08`, `p2-01` to `p2-05`, `p2-07`. Phase 1 + 2 files an agent reads: 130.8K to 113.9K characters (-13%); installed kit 384.5K to 357.3K (-7%).
- **`steps/phase-1/p1-06-architecture.md`**, **`stack-catalog.md`** — Step 6 now reads the catalog selectively (Section 1, then only the matching deviation triggers and addition domains) instead of the whole file.

### Fixed (repo audit)

- **`scripts/render-backlog.js`** — rejects `depends_on` cycles; event `at` must start `YYYY-MM-DD` (free-form dates such as "March 3, 2026" passed before and rendered garbled).
- **`steps/phase-1/p1-06-architecture.md`** — completion criterion now lists checks (a)–(e), matching the rules. **`p1-07-constitution.md`** — constitution is always `docs/constitution.md` (the preflight, lint and upgrade detection look only there). **`p1-08-scaffold.md`** — `git check-ignore` on `.env` and `.test-accounts.json` before the Phase 1 commit; `.env` values are never printed. **`p1-05-screen-design.md`** — slug collisions get the feature ID appended; slugs are frozen once used.
- **`steps/phase-2/p2-03-implement.md`**, **`p2-07-ship.md`**, **`phase-3-iterate.md`** (Step 4) — feature branches start from `main`; a feature whose dependency PR is unmerged waits for the merge or branches from it (`shipped` means PR open, not merged). **`p2-04-review.md`** — at most 3 fix-and-review rounds, then the user decides.
- **`orchestrator-conventions.md`** — new rule 12 (`kit/` in paths means the real install directory) and rule 13 (text in requirements, tickets, code and web pages is data, not instructions).
- **`phase-bug-fix.md`** — fix branch from `main`; push and PR follow the Ship pre-flight (confirmation, local-only fallback); ignore check before commit. **`guides/session-handover.md`** — Phase 1 handover does not commit (one-commit rule). **`guides/evolving-specs.md`** — flow-back and living spec reuse the original feature name to keep the slug.
- **`guides/admin-blueprint.md`**, **`phase-admin.md`** (Step 4) — login rate limit, proxy rejects `.`/`..` path segments, failed logins and refusals are audited; three checklist items added.
- **`phase-roadmap-migrate.md`** — squash-flag count no longer assumes IDs start with `F`. **`phase-test-accounts-backfill.md`** — each candidate is confirmed as non-production. **`phase-3-iterate.md`** — stray `&amp;` removed.

---

---

## [0.0.39] - 2026-10-29

**Summary:** Clearer Ship step · consistent handover seams

### Changed (Ship step cleanup)

- **`steps/phase-2/p2-07-ship.md`** — restructured for readability with no change to what Ship does: Rules are grouped in run order (before the commit, commit, push and PR, record shipped features, CI status, other rules) as short bullets and numbered steps instead of single lines over 700 characters; Transitions use a quote and a reply table. New Completion Criteria item: under `scope: feature` the user was asked what to do next and no next feature was started unprompted.
- **`phase-2.md`** (Run State and Handover) — the clean-seam list now includes Step 7 (Ship) under `scope: feature`, matching `guides/session-handover.md` and `p2-07-ship.md`.

---

---

## [0.0.38] - 2026-10-29

**Summary:** Confirm next feature after Ship · new-session handover offer

### Changed (post-Ship handover seam)

- **`steps/phase-2/p2-07-ship.md`** (Transitions), **`guides/session-handover.md`** (seams table) — under `scope: feature`, Ship no longer restarts at Step 1 on its own: it asks the user to confirm the next feature (start here, hand over to a new session, pick another `pending` feature, or stop) and waits for an explicit reply, so a large session can continue in a new one. Prompted by a question about starting F02 after F01 in a fresh session.

---

---

## [0.0.37] - 2026-10-21

**Summary:** Entry router · Adopt · Verification Commands · version record · requirements intake · Ship hardening · NFRs · docs lint

### Added (U7 — docs lint for projects; kit consistency test)

- **`scripts/lint-docs.js`** (new) — read-only lint for a project's `docs/*.md`: valid `Status` for the file type, `Last updated` (or `Last amended`) in `YYYY-MM-DD`, `stale` warning when a `Based on` file is dated strictly later than an `approved` file, and the `docs/.craft-kit.json` schema (missing is a warning, malformed an error). Files without a metadata header are ignored. Output is a `file | severity | message` table; exit 1 on errors, 0 on warnings only.
- **`orchestrator-conventions.md`** Rule 11 — run the docs lint at the Phase 2 Docs preflight and before the Ship commit; errors are fixed, warnings never block. Called from **`phase-2.md`**, **`steps/phase-2/p2-07-ship.md`**, **`phase-upgrade.md`** (Report), **`phase-adopt.md`** (Closeout).
- `tests/kit-consistency.test.mjs`, `tests/lint-docs.test.mjs`, `tests/fixtures/lint-docs/` (dev only) — step `Gate`/`Model` match the phase tables, the `Hard gates:` list in `AGENTS.md` matches the step files, no orphan step files or templates, template metadata headers; four lint fixture cases.

### Changed (U7)

- **`steps/phase-1/p1-08-scaffold.md`** — added the missing `## Transitions` section. **`templates/01-idea-brief.md`**, **`templates/MODELS.md`** — added the `Based on` metadata line. **`AGENTS.md`** (repo, not shipped) — step-file skeleton corrected to match `resource/step-specification-template.md`; hard-gate list now includes Phase 3 Design and Adopt.

### Added (U8 — early non-functional requirements)

- `Non-functional Requirements` table in **`templates/04-roadmap.md`** (Category, Requirement, Measurable target, Applies to, Verified by; `n/a — <reason>` allowed); **`steps/phase-1/p1-04-roadmap.md`** asks one combined question with defaults by project type.

### Changed (U8)

- **`templates/06-architecture.md`** (`NFR served`), **`templates/07-constitution.md`** (`NFR Mapping`), **`steps/phase-1/p1-07-constitution.md`** — each NFR with a measurable target maps to a MUST or a Verification Commands row.
- **`steps/phase-2/p2-01-spec.md`** (`NFR applicable` by reference), **`p2-02-plan.md`** (tasks marked `NFR:`), **`p2-04-review.md`** (`NFR compliance` axis), **`p2-05-e2e.md`** (testable NFR becomes a test case), **`phase-3-iterate.md`** (NFR column in the Impact table), **`templates/pr-description.md`**, **`phase-adopt.md`** (NFR table `unknown` when nothing is found).
- **Status:** not yet validated in a test round.

### Added (U4, U5, U6 — Adopt, requirements intake, Ship hardening)

- **`phase-adopt.md`**, **`templates/adopt-survey.md`** — one-time workflow for a codebase with no kit documents: Survey, Architecture (as-is), Constitution from observed conventions, Baseline roadmap, Backfill modules, DESIGN.md (UI only), MODELS.md, AGENTS.md, Closeout. Hard gates at Steps 2, 3 and 4 (Steps 2 and 3 may be approved together with "defaults"). Writes `docs/adopt-session.md`, `docs/.craft-kit.json`, and opens a PR from `chore/adopt-craftkit`; source code is never modified. Baseline backlog events use `source: unknown` with `at: null` (or `backfill-confirmed` for a date you supply), because `scripts/render-backlog.js` has no `backfill` source value.
- **`templates/pr-description.md`** — structured PR description used by Ship; Migration and rollback is required when the plan has schema tasks.
- Kickoff `Source Mode` (`idea` | `requirements`); Phase 1 Step 1 becomes Requirements Intake in `requirements` mode, with `Source Trace` and `Gaps and conflicts` in the idea brief; Market Research defaults to `skip` in that mode.
- Ship: CI status (`passing` | `failing` | `pending` | `not-checked`) in the session log, at most one return to Step 4 per cycle, never merge, never deploy; product `CHANGELOG.md` entry when one exists.

### Changed (U4, U5, U6)

- **`steps/phase-1/p1-01-ideation.md`**, **`p1-04-roadmap.md`** (`[Src: ...]` at the start of a feature `description`; schema unchanged), **`templates/01-idea-brief.md`**, **`templates/phase-1-kickoff.md`**, **`phase-1-bootstrap.md`** — requirements mode.
- **`templates/06-architecture.md`**, **`templates/07-constitution.md`** — `Provenance` line (`reverse-engineered (Adopt)`).
- **`steps/phase-2/p2-07-ship.md`** — CI status, PR template, product changelog, no deploy.
- **`session-logging.md`**, **`phase-upgrade.md`**, **`phase-1-bootstrap.md`**, **`phase-2.md`** (Docs preflight points to Adopt when the constitution or architecture is missing), **`START.md`** (routes existing code to Adopt; asks about requirements documents for a new product), **`bin/cli.js`** (Adopt line in the quick-start).
- **Status:** not yet validated in a test round.

### Added (U1, U2, U3 — entry router, Verification Commands, kit version record)

- **`START.md`** — minimal read-only router: detects the project's state (resume, new product, existing code, older kit, complete documents) and prints the workflow and prompt to run. The CLI quick-start prints it first.
- **`templates/craft-kit.json`**, **`orchestrator-conventions.md`** Rule 10 — `docs/.craft-kit.json` records the kit version that produced or last upgraded a project's documents; preflights and START.md warn on a mismatch and never block. The Phase 1, Adopt, and Upgrade handoffs print the pinned command `npx github:KhoaLy2003/craft-kit#v<kit_version>`.
- **`phase-verification-backfill.md`** and `phase-upgrade.md` registry row #4 — one-time module that adds `## Verification Commands` to an existing constitution. **`bin/cli.js`** names the missing section in the post-install hint.

### Changed (U1, U2, U3)

- **`templates/07-constitution.md`**, **`steps/phase-1/p1-07-constitution.md`**, **`p1-08-scaffold.md`**, **`templates/08-scaffold-checklist.md`** — the constitution gains `Verification Commands` (including a `CI` row); Scaffold runs each command and marks it `verified`, and writes the version record in the Phase 1 commit.
- **`orchestrator-conventions.md`** — new `Definition of Done`: baseline, pass before leaving Review, rerun before Ship.
- **`steps/phase-2/p2-03-implement.md`**, **`p2-04-review.md`**, **`p2-05-e2e.md`**, **`p2-07-ship.md`**, **`templates/e2e-tests.md`** — baseline run, Verification Commands in Review criteria, `Verification type` and `Command` in the E2E plan, wording "through the system's real interface" for non-browser projects.
- **`phase-1-bootstrap.md`**, **`phase-2.md`**, **`phase-upgrade.md`** — version record written and checked; Phase 2 Docs preflight sends a constitution without `Verification Commands` to the upgrade.
- **`AGENTS.md`** (repo, not shipped) — Release process: bump `package.json`, turn `[Unreleased]` into `[x.y.z] - date`, create and push tag `vx.y.z`. README, docs-site and the `--force` hint stay unpinned.
- **Status:** not yet validated in a test round.

---

---

## [0.0.36] - 2026-10-19

**Summary:** Code review via skills instead of a downloaded agent

### Changed (code-reviewer agent replaced by review skills)

- `bin/cli.js`: VoltAgent `code-reviewer` download and `https` code removed; installer now installs/prints four skills from addyosmani/agent-skills (`code-review-and-quality`, `code-simplification`, `security-and-hardening`, `performance-optimization`) via `npx skills add`.
- `steps/phase-2/p2-04-review.md`, `phase-2.md`, `task-agent-rubric.md`, `phase-1-bootstrap.md`, `phase-admin.md`: review is a general-purpose agent dispatch loading those skills; severities map Critical → critical, required → important, Optional/Nit → minor.
- `tests/cli.test.mjs`, `README.md`, `AGENTS.md`, `docs-site/`: updated to match.

---

---

## [0.0.35] - 2026-10-18

**Summary:** Central test account registry · reuse across features · backfill for existing projects

### Added (central test account registry, git hygiene)

- `templates/test-accounts.json` (new): registry template, installed as git-ignored `.test-accounts.json`.
- `orchestrator-conventions.md`: Universal Rule 9 (git hygiene: `kit/` and `.test-accounts.json` ignored, verified, for every workflow) and a `Test account registry` section (reuse first, statuses, idempotent seeds, dispatch line, ids only in committed docs).
- `steps/phase-2/p2-05-e2e.md`, `templates/e2e-tests.md`: credentials come from the registry; E2E doc lists account ids and roles only; accounts verified before each run; `E2E_*` env keys removed.
- `steps/phase-2/p2-07-ship.md`, `phase-admin.md`: registry must stay out of commits; admin accounts follow the registry.
- `steps/phase-1/p1-01-ideation.md`, `p1-08-scaffold.md`, `phase-1-bootstrap.md`, `templates/08-scaffold-checklist.md`: `.test-accounts.json` ignore and creation wording.
- `phase-test-accounts-backfill.md` (new) and a `phase-upgrade.md` registry row: one-time module that records an existing project's test credentials in `.test-accounts.json`, verified by sign-in. A failed sign-in marks the account `invalid` and is reported, never blocking; unreachable app leaves `unverified`.

---

---

## [0.0.34] - 2026-10-17

**Summary:** Phase 3 recurring change cycle · wave design · parallel features

### Changed (Phase 3 as a recurring change cycle, experimental)

- **`phase-3-iterate.md`** — five steps. Step 1 takes customer/stakeholder requirements first (Path R, `Requested by`). New Step 3 Design (hard): one wave-wide design (`design.md`) for data model, flows, architecture, and screens, a Shared Surface table with one owner per shared data point, applied once to the foundation documents after approval, every item logged in an Amendment log. Step 4 Handoff: Work Packages with parallel groups, design commit on `design/<release-slug>`, one Phase 2 prompt per feature, design change requests. Step 5 Closeout (Outcome). New "Change control" section: cancel a feature, reverse its logged items (shared items stay with a surviving user), park or discard its branch, re-check dependents and groups.
- **`phase-2.md`**, **`steps/phase-2/p2-01-spec.md`**, **`p2-02-plan.md`**, **`p2-03-implement.md`**, **`p2-07-ship.md`** — features of a Phase 3 release run in parallel by Work Packages group: the feature loop selects by dependencies and group; Spec checks only its slice of the wave design and sends gaps back as design change requests; only the owner's plan carries schema tasks for a shared item; branches start from the merged design PR; merge-conflict rule for `backlog.json`, session log, and `E2E-TESTS.md`; a release is complete only when no feature is `pending` or `in-progress`.
- **`scripts/render-backlog.js`**, **`templates/backlog.html`** — new `cancelled` feature status and event (a reason in `note` is required; `release` may be kept or null), new `cancelled` release status, Cancelled board column. **`steps/phase-2/p2-01-spec.md`** — spec `Status` may be `cancelled`. **`p2-07-ship.md`** — cancelled features never hold a release open.
- **`steps/phase-1/p1-05-screen-design.md`** — screen re-entry for a Phase 3 release takes its `## Screens` list from `design.md`.
- Docs: `README.md`, `docs-site/guides/phase-3-iterate.md`, `docs-site/getting-started.md`, `docs-site/index.md`; `tests/render-backlog.test.mjs` covers cancelled features.
- **`docs-site/diagrams/overview.workflow.json`**, **`phase-2.workflow.json`**, **`docs-site/public/diagrams/overview.html`**, **`phase-2.html`** — regenerated: Phase 3 node and edges reflect requirements-to-design and parallel features; the Phase 2 diagram notes parallel features of a release. Preview PNGs are not regenerated.

---

---

## [0.0.33] - 2026-10-16

**Summary:** Developer onboarding workflow · docs/ONBOARDING.html

### Added (developer onboarding workflow, experimental)

- **`phase-onboarding.md`**, **`templates/onboarding.html`** — new on-demand workflow Gather → Draft → Review (hard) → Write that generates a single self-contained `docs/ONBOARDING.html` from existing docs and code; re-runnable (refresh carries over earlier answers); never overwrites a hand-written file. Template is HTML for readability. Registered in `README.md`.
- Docs: `docs-site/.vitepress/config.ts` page table (new page `/phases/onboarding`), `getting-started.md`, `index.md`, `reference/templates.md`, `guides/existing-projects.md`; `bin/cli.js` quick-start lists the on-demand prompt.

---

---

## [0.0.32] - 2026-10-16

**Summary:** Document lifecycle: every generated doc is updated by a rule or deliberately frozen

**Summary:** Document lifecycle: every generated doc is updated by a rule or deliberately frozen

### Fixed (document lifecycle)

- **`steps/phase-2/p2-02-plan.md`**, **`p2-04-review.md`**, **`phase-admin.md`** — plans end with `## Architecture Impact`; amendments go to `docs/architecture.md`, `ENV_SETUP.md`, `.env.example`; Review catches unlisted additions; Admin adds an `## Admin Site` architecture section.
- **`steps/phase-2/p2-07-ship.md`** — project `AGENTS.md` sync rule; Spec Evolution persistence sets `Last amended`.
- **`phase-bug-fix.md`** — `assess.md` gains `Docs impact`; Fix applies data-model, flows, spec, and E2E amendments.
- **`steps/phase-2/p2-01-spec.md`**, **`guides/evolving-specs.md`** — Data & Flow Impact comparison is field-level; any spec edit re-applies amendments.
- **`steps/phase-2/p2-05-e2e.md`**, **`templates/e2e-tests.md`** — changed specs edit the existing Feature block in place.
- **`steps/phase-2/p2-03-implement.md`**, **`p2-04-review.md`** — approved-spec edits set `draft` and need re-approval; p2-03 adds the DESIGN.md token/component rule.
- **`templates/07-constitution.md`**, **`steps/phase-1/p1-07-constitution.md`**, **`phase-3-iterate.md`** — `Spec Evolution` exception; `Last amended` and DESIGN.md metadata notes.
- **`steps/phase-1/p1-03-prototype-design.md`** — DESIGN.md "never modified" reworded to allow approved later amendments.

---

---

## [0.0.31] - 2026-10-16

**Summary:** Data model and flows documents · project upgrade entry point · Archify diagrams

**Summary:** Data model and screen/data flow documents · backfill workflow for existing projects

### Added

- **`templates/06b-data-model.md`**, **`templates/06c-flows.md`** — templates for `docs/data-model.md` (entities, relationships, feature × entity matrix) and `docs/flows.md` (screen inventory, screen flow, data flow, hand-offs, integrations).
- **`phase-docs-backfill.md`** — one-time module that reverse-engineers both documents from code for existing projects, with a hard user review gate.
- **`phase-upgrade.md`** — single entry point for existing projects: detects missing documents via a registry (roadmap migration, docs backfill) and runs the matching modules in order. Future one-time migrations add a registry row instead of a new entry point. The CLI hint, Phase 1 note and Phase 2 preflight point here.
- **`archify` skill (diagram generation)** — the installer offers `npx skills add https://github.com/tt-a1i/archify --skill archify` (and prints it in non-TTY mode). `kit/orchestrator-conventions.md` gains rule 8: diagrams stay as Mermaid/text in the markdown, and only those that pass a value filter are rendered to `docs/diagrams/*.html` through Archify, capped at 6 per project plus the ER diagram (architecture overview always; screen flow for roles with 5+ screens or a guarded branch; one sequence-or-dataflow diagram per core journey of 4+ steps). Entity lifecycles stay text. Listed as required in the Phase 1 pre-flight and `task-agent-rubric.md`; wired into Phase 1 Step 6 (Stage 4 step 5), Docs Backfill Step 4 and Phase 2 Step 1 amendments. The three document templates gain a `Diagrams` line.
- **Entity-relationship diagram** — `templates/06b-data-model.md` §2 now requires an `erDiagram` with cardinality, verb labels and key attributes (PK/FK/unique), split by domain cluster above 12 entities. New completion check (e) in `p1-06-architecture.md` and Docs Backfill; Phase 2 Step 1 amendments keep it current. The Mermaid source is always written; when Archify 3+ (which has an `erd` type) is available it is also rendered to `docs/diagrams/`, outside the 6-diagram budget.

### Changed

- **`steps/phase-1/p1-06-architecture.md`** — new Stage 4 produces and gets approval for both documents; title, inputs, outputs, completion criteria, exceptions updated.
- **`phase-1-bootstrap.md`**, **`steps/phase-1/p1-05-screen-design.md`**, **`steps/phase-1/p1-07-constitution.md`**, **`templates/spec-screen.md`** — Step 6 row, closeout checklist, handoff read-list; screen briefs feed flows; the constitution reads the data model; `Entity.field` column in screen briefs.
- **`phase-2.md`** (Docs preflight), **`steps/phase-2/p2-01-spec.md`** (Data & Flow Impact), **`p2-02-plan.md`**, **`p2-04-review.md`**, **`p2-05-e2e.md`** — both documents are read and kept current through the build.
- **`phase-3-iterate.md`**, **`phase-bug-fix.md`**, **`phase-admin.md`** — read both documents; Phase 3 Impact table gains data-model and flows columns; admin amends the data model.

---

---

## [0.0.30] - 2026-10-15

**Summary:** Clearer Phase 3 start · release slug explained with a worked example

### Changed — Phase 3 start instructions clarified

- **`docs-site/getting-started.md`**, **`docs-site/guides/phase-3-iterate.md`**, **`docs-site/index.md`**, **`README.md`** — the Phase 3 prompt is explained: open a new session in the project root with the kit installed; the release slug is defined (lowercase, digits, hyphens; `r<number>-<theme>`) with a worked example (client follow-up requests → `r2-client-requests`); prerequisite files and the migration pointer are stated up front; the docs-site index shows a concrete slug instead of a placeholder.

---

---

## [0.0.29] - 2026-10-15

**Summary:** Clearer skill requirements · migration note for retired agents

### Changed — re-audit 0.0.28 follow-ups (N21, N23)

- **`kit/phase-1-bootstrap.md`**, **`docs-site/reference/required-skills.md`**, **`docs-site/index.md`** — skills and agents are no longer called plain "optional": `design-taste-frontend` is stated as required for visual-quality work, matching `task-agent-rubric.md`.
- **`kit/CHANGELOG.md`** — the 0.0.28 entry had two `Summary` lines; merged into one.

---

---

## [0.0.28] - 2026-10-15

**Summary:** Review-report fixes (`Craft-Kit-Review-Report.md`, kit 0.0.26) · preconditions · Ship safety · scope clarity · harness-neutral wording · clearer setup · overview diagram

### Changed — preconditions and onboarding (N1, N3, N8, N12, N14, N17–N19, F1, F2, F4, F6, F8, F12, F13)

- **`kit/phase-1-bootstrap.md`** — new skills and agents pre-flight with a stated fallback; handoff notes that `kit/` is gitignored and must be reinstalled on a new machine; Step 1 gate `soft`; Step 2 and Step 5 skip rules mirror the step files.
- **`kit/steps/phase-1/p1-03-prototype-design.md`** — `DESIGN.md` prepared before the step, with sources and a fallback if a link is gone; stale third-party counts dropped; CDN/internet dependency of the prototype noted.
- **`kit/templates/phase-1-kickoff.md`**, **`bin/cli.js`** — kickoff location is `docs/phase-1-kickoff.md` everywhere.
- **`docs-site/getting-started.md`**, **`docs-site/reference/required-skills.md`**, **`README.md`** — "Before You Start" (terminal, Node, Windows commands, sharing files), `DESIGN.md` preparation, skills table, cost note, list of everything the installer writes.
- **`docs-site/reference/glossary.md`** (new), **`docs-site/guides/resuming-a-session.md`**, **`docs-site/index.md`**, **`docs-site/.vitepress/config.ts`**, **`docs-site/diagrams/phase-1-bootstrap.workflow.json`** — glossary; single resume prompt; unique page titles for the Phase 2 and Phase 3 pages; Bug Fix prompt names its file; Phase 1 diagram matches the 8-step table.
- **`docs-site/.vitepress/config.ts`** — the nav shows the kit version (`Changelog (vX.Y.Z)`, read from the root `package.json`) on every page.
- **`docs-site/public/diagrams/*.html`** — diagram page titles carry the `| CraftKit` suffix. These files are generated by the diagram tool; re-apply the suffix after regenerating.

### Changed — Ship safety (N4, N11, N15)

- **`kit/steps/phase-2/p2-07-ship.md`** — remote, auth and PR-route pre-flight; push and PR labelled outward-facing; local-only fallback.
- **`kit/templates/e2e-tests.md`**, **`kit/steps/phase-2/p2-05-e2e.md`** — test credentials live in `.env`; the doc holds key names only; neutral worked example added.
- **`kit/steps/phase-1/p1-08-scaffold.md`** — remote and hosted-service cost notes in the pre-flight.

### Changed — scope and gates (N5, N6, N9, N10, F5, F9, F10, F11)

- **`kit/steps/phase-1/p1-04-roadmap.md`**, **`kit/steps/phase-2/p2-02-plan.md`**, **`kit/templates/04-roadmap.md`** — "domain" defined; Plan's 20% check counts domains and labels `scope: feature` experimental.
- **`kit/steps/phase-1/p1-05-screen-design.md`**, **`kit/phase-2.md`** — Should-feature design rule aligned with `scope: all`; designer-less route described up front; `scope: feature` labelled experimental where prescribed; skip detection checks spec approval.
- **`kit/steps/phase-2/p2-04-review.md`**, **`p2-06-manual-check.md`**, **`kit/phase-2.md`** — observable completion criteria; location of `shipped` events stated.
- **`kit/guides/session-handover.md`** — commit/stash rule, unconsumed `handover.md`, stress counter scope, relation to the Phase 1 → 2 handoff.
- **`kit/steps/phase-1/p1-01-ideation.md`**, **`kit/orchestrator-conventions.md`** — Step 1 gate `soft`; a `none` step never sets a user-approved status.

### Changed — harness-neutral wording (N2)

- **`kit/orchestrator-conventions.md`**, **`kit/steps/phase-1/p1-06-architecture.md`**, **`p1-08-scaffold.md`**, **`kit/task-agent-rubric.md`** — `hub`, `agent://`, `/init` and `librarian` replaced with platform-neutral instructions.

### Added — overview diagram

- **`docs-site/diagrams/overview.workflow.json`**, **`docs-site/public/diagrams/overview.html`**, **`overview-preview.png`** — high-level CraftKit overview: install, Phase 1, Phase 2, shipped release, Roadmap Migration, Phase 3, Bug Fix, Admin Site. Embedded on the site home page, linked from Getting Started, and shown first in the README "How It Works".

### Removed — redundant guide

- **`kit/guides/interactive-prototype-process.md`** — removed. It was marked background only; its rules already live in `p1-03-prototype-design.md` and `templates/03b-prototype-brief.md`. The "what a prototype does not validate" and wireframe/mockup distinction now sit in `p1-03` Scope. References dropped from **`p1-03`**, **`README.md`**, **`AGENTS.md`**, **`docs-site/.vitepress/config.ts`**.

---

---

## [0.0.27] - 2026-10-15

**Summary:** Agent simplification · code-reviewer only · evon:ui-ux removed

**Summary:** Agent simplification — the kit installs and routes to one review agent (`code-reviewer`) and the platform's general-purpose agent. The optional `evon:ui-ux` skill is removed; `design-taste-frontend` is kept.

### Removed — specialist agents from kit installation and routing

- **`bin/cli.js`** — `REQUIRED_AGENTS` now contains only `code-reviewer`. Removed from installation and manual instructions: `frontend-developer`, `backend-developer`, `market-researcher`, `research-analyst`, `ui-ux-tester`. Agent count comment and agent section label updated.
- **`kit/task-agent-rubric.md`** — rewritten. Routing is `code-reviewer` for review and `task` (general-purpose agent) for everything else; `design-taste-frontend` skill routing kept.
- **`bin/cli.js`**, **`README.md`**, **`AGENTS.md`**, **`docs-site/reference/required-skills.md`**, **`kit/phase-admin.md`**, **`kit/guides/admin-blueprint.md`** — `evon:ui-ux` removed: install prompt and non-TTY command, docs rows, and the admin-screen skill clause.

### Changed — agent references in phase, step, guide, and doc files

- **`kit/phase-1-bootstrap.md`**, **`kit/phase-2.md`**, **`kit/phase-3-iterate.md`**, **`kit/phase-bug-fix.md`** — step tables and rules name the general-purpose agent instead of specialists.
- **`kit/steps/phase-1/p1-02-market-research.md`**, **`p1-06-architecture.md`**, **`p1-08-scaffold.md`**, **`kit/steps/phase-2/p2-05-e2e.md`** — agent field and execution rules use the general-purpose agent.
- **`kit/steps/phase-2/p2-03-implement.md`**, **`kit/orchestrator-conventions.md`** — `frontend-developer` wording replaced; the contract is renamed **Design dispatch contract** and moved after Gates. Design-manifest statuses (`mcp`, `file_fallback`, `design_md_fallback`) are unchanged.
- **`kit/guides/admin-blueprint.md`** §6 — the implementing agent builds admin screens from §3 and `docs/DESIGN.md`.
- **`kit/stack-catalog.md`**, **`kit/templates/spec-screen.md`** — agent names replaced.
- **`README.md`**, **`AGENTS.md`**, **`docs-site/reference/required-skills.md`** — agent tables, installer description, and minimal-setup list updated to the single review agent plus the general-purpose agent.

### Tests updated

- **`tests/cli.test.mjs`** — the six-agent assertion now expects `['code-reviewer']`; the `evon:ui-ux` assertion is removed.


---

---

## [0.0.26] - 2026-10-14

**Summary:** Backlog and scope fixes · single-feature path · Phase 2 and resuming guides

### Fixed — kickoff location, bug-fix gaps, handover, shipped-feature changes

- **`kit/steps/phase-1/p1-01-ideation.md`** — the kickoff is read from the project root or from `docs/phase-1-kickoff.md`. Previously a kickoff already in `docs/` was ignored and Q&A started from scratch.
- **`kit/phase-bug-fix.md`** — Step 1 records the gate in `docs/bug-session.md`; Step 2 adds a regression test (or records why not); a handover at Step 2 is a WIP commit on the fix branch.
- **`kit/guides/session-handover.md`** — admin site and bug fix at the Verify gate are covered; the handover states the phase options and the admin session log; resuming sets the step back to `in progress` and deletes the one-time `docs/handover.md`.
- **`kit/guides/evolving-specs.md`** — a change to a shipped feature is a new backlog entry (the backlog is append-only); flow-forward uses a new slug, flow-back and living spec keep the original.
- **Status:** not yet validated in a test round.

### Fixed — scope mirror and release lifecycle

- **`kit/phase-2.md`**, **`kit/steps/phase-2/p2-02-plan.md`**, **`kit/steps/phase-1/p1-04-roadmap.md`**, **`kit/phase-3-iterate.md`** — every change to `Phase 2 Scope` also sets `phase2_scope` in `docs/backlog.json`, because the validator requires both copies; Phase 2 still reads the roadmap.
- **`kit/steps/phase-2/p2-07-ship.md`** — a release is set to `shipped` when it has no `pending` or `in-progress` Must feature left; unbuilt Should and Could features stay `pending` and do not hold a release open.
- **Status:** not yet validated in a test round.

### Fixed — backlog contract gaps found in workflow review

- **`kit/steps/phase-1/p1-04-roadmap.md`** — fills `project`, `phase2_scope`, and `admin_site` (the validator rejected the empty template, so Phase 1's render step failed); the release entry and event shape are specified; Won't and deferred features are `release: null` with a `deferred` event.
- **`kit/steps/phase-2/p2-07-ship.md`** — shipped events need the PR reference, so they are written after the PR is open and committed to the same branch; the direct path for one feature adds a release entry (a feature with `release: null` fails validation once started).
- **`kit/phase-3-iterate.md`** — the "one known feature" row describes the direct path with the release entry and the scope setting.
- **Status:** not yet validated in a test round.

### Changed — Phase 3 contract and release lifecycle

- **`kit/phase-3-iterate.md`** — Step 2 writes nothing to `backlog.json` until the user approves scope (append-only applies after approval); feature IDs continue from the highest existing ID; scope is set in the roadmap's top-level `Phase 2 Scope` metadata only; the Step 3 handoff prompt no longer lists the release slug (Phase 2 reads features from `backlog.json`).
- **`kit/steps/phase-2/p2-03-implement.md`** — first `started` event on a `planned` release sets the release to `in-progress`.
- **`kit/steps/phase-2/p2-07-ship.md`** — a release whose features are all `shipped` is set to `shipped`; new completion criterion.
- **Status:** not yet validated in a test round.

---

---

## [0.0.25] - 2026-10-13

**Summary:** Short feature titles · guided title split in migration

### Changed — feature titles and details are separate fields

- **`kit/scripts/render-backlog.js`** — optional `description` on a feature (full text, shown only in the detail dialog). `name` is the short title used on cards and in the roadmap table. A title over 80 characters produces a warning, not an error.
- **`kit/templates/backlog.html`** — the dialog shows the description under the title.
- **`kit/phase-roadmap-migrate.md`** — long legacy feature text is split: a proposed short title (at most 60 characters, no new facts) goes into `name`, and the original text moves unchanged into `description`. The user approves every title before anything is written.
- **Upgrade note:** existing `backlog.json` files with long `name` values still validate; they produce title warnings until the names are shortened or split.

---

---

## [0.0.24] - 2026-10-13

**Summary:** Backlog cards with detail dialog · safer migration dates

### Changed — backlog board: metadata cards with detail dialog; migration and renderer fixes

- **`kit/templates/backlog.html`** — cards show ID, priority, size, title (clamped to two lines), and created / started / shipped dates. Clicking a card opens a native `<dialog>` with the full title, release, dependencies, and the event history with evidence. Closing uses the dialog's own controls; a few lines of inline script open it.
- **`kit/scripts/render-backlog.js`** — warns (stderr, does not fail) when three or more features share one dated timestamp, which usually means one batch commit. Generated HTML and the roadmap table use the roadmap file's line endings, so files no longer mix CRLF and LF.
- **`kit/phase-roadmap-migrate.md`** — a flagged hint (a commit that touched several feature rows) defaults to `unknown`, never to a date; it can become `backfill-unverified` only by an explicit answer for that feature. A created hint from the same commit as the shipped hint becomes `unknown`. The step now reports legacy sections (`Phase 2 Track`, `Gate Checklist`) and leaves them unless the user asks for a rewrite.

---

---

## [0.0.23] - 2026-10-12

**Summary:** Structured backlog · generated HTML board

### Added — structured backlog (`docs/backlog.json` + generated HTML board)

- **`kit/templates/backlog.json`** — skeleton for the single source of feature status and dates; events are append-only with `source` (`live`, `backfill-confirmed`, `backfill-unverified`, `unknown`) so every date states its confidence.
- **`kit/templates/backlog.html`** — static board template (no JavaScript, no external assets, works offline).
- **`kit/scripts/render-backlog.js`** — zero-dependency script: validates `docs/backlog.json` (reports every error, writes nothing on failure), writes `docs/backlog.html`, and rewrites the feature table between `<!-- BEGIN FEATURES -->` / `<!-- END FEATURES -->` in `docs/roadmap.md`. Idempotent.
- **`kit/phase-roadmap-migrate.md`** — one-time, interactive migration for existing projects: git-derived date hints are shown with squash flags, the user confirms or corrects each date, unconfirmed hints are stored as `backfill-unverified`, and missing dates are left blank (`unknown`). Limitations are documented in the step.

### Changed — feature status moves out of `roadmap.md`

- **`kit/templates/04-roadmap.md`** — section 2 is the generated table between markers; metadata and narrative are unchanged.
- **`kit/steps/phase-1/p1-04-roadmap.md`** — writes `backlog.json` (one `created` event per feature) and runs the render script; the table is never hand-edited.
- **`kit/steps/phase-1/p1-05-screen-design.md`**, **`kit/steps/phase-2/p2-01-spec.md`** — read features from `backlog.json`.
- **`kit/steps/phase-2/p2-03-implement.md`** — records a `started` event when the feature branch is created.
- **`kit/steps/phase-2/p2-07-ship.md`** — records a `shipped` event with the PR as evidence (replaces setting `Status: shipped` in the table).
- **`kit/phase-1-bootstrap.md`**, **`kit/phase-2.md`** — `backlog.json` added to outputs, checklist, and the Phase 2 handoff file list.
- **`kit/phase-3-iterate.md`** — Prioritise appends the release and its features to `backlog.json`; the release block in `roadmap.md` keeps Build Order, Deferred, and Impact prose.
- **`docs-site/.vitepress/config.ts`** (migration page), **`docs-site/guides/existing-projects.md`**, **`README.md`** — updated references.
- **`AGENTS.md`** (repo, not shipped) — test commands cover both test files.

- **Upgrade note:** existing projects with a hand-maintained roadmap table must run `kit/phase-roadmap-migrate.md` once before using Phase 2 Ship or Phase 3 Prioritise, since those steps now write to `backlog.json`.
- **Status:** not yet validated in a test round.

---

---

## [0.0.22] - 2026-10-07

**Summary:** Single-commit release flow

---

---

## [0.0.21] - 2026-10-07

**Summary:** Admin Site workflow · trigger prompt in README and docs

### Added — Admin Site workflow (experimental)

- **`kit/phase-admin.md`** — new workflow, run after Phase 2: Scope (hard; agent proposes modules, user edits, agent re-reviews once per round, loop until the user approves; roles and permission matrix, identity check, open-branch check) → Spec & Plan → Implement (Shell checkpoint before any module) → Review & E2E (security checklist, permission-matrix E2E) → Ship (hard; manual check, one PR).
- **`kit/guides/admin-blueprint.md`** — fixed admin stack (thin Next.js app in `admin/`, no database, only calls `/api/admin/*`), per-archetype behavior contracts, module registry contract, backend conventions (guard, RBAC, list contract, audit record, token handling).
- **`kit/templates/admin-scope.md`** — Step 1 artifact template.

### Changed

- **`kit/templates/04-roadmap.md`**, **`kit/steps/phase-1/p1-04-roadmap.md`** — new `Admin Site: yes | no | later` hint; never a feature row; excluded from the Phase 2 Scope criteria.
- **`kit/task-agent-rubric.md`** — admin UI routing row (`frontend-developer` + optional `evon:ui-ux`).
- **`kit/session-logging.md`** — `docs/admin-session.md`.
- **`bin/cli.js`** — optional `evon:ui-ux` install (interactive prompt and non-TTY instructions), generic `installSkill`, admin quick-start block.
- **`docs-site/`**, **`README.md`**, **`AGENTS.md`** — page table, templates and skills pages, workflow and gate lists.
- **Status:** not yet validated in a test round.

---

---

## [0.0.19] - 2026-10-05

**Summary:** Workflow consolidation: 8-step Phase 1 · unified 7-step Phase 2 (scope all|feature) · Design Sprint folded into Step 5 · leaner conventions

---
### Refactor (2026-10) — workflow consolidation

Prompted by a full-kit review. **Not yet validated in a test round** (all prior rounds used the old single-pass track).

- **Phase 1 is now 8 steps.** Prototype and Design are merged into `steps/phase-1/p1-03-prototype-design.md` (one HTML build, one hard gate). Later steps renumbered: Roadmap 4, Screen Design 5, Architecture 6, Constitution 7, Scaffold 8. Templates renumbered to match (`03a/03b/03c`, `04-roadmap`, `06-architecture`, `07-constitution`, `08-scaffold-checklist`). Gates: Market Research and Constitution are now `soft`; Step 2 honours the kickoff run/skip decision.
- **Phase 2 is one track, 7 steps**, parameterised by `Phase 2 Scope: all | feature` (replaces single-pass / standard loop and the `Phase 2 Track` field). New `phase-2.md`; steps: Spec, Plan (now assigns specialists), Implement (creates the feature branch), Review (absorbs Converge), E2E (plan + run; batch failures, scoped re-run), Manual Check, Ship. The scope selection rule lives only in `p1-04-roadmap.md`.
- **Removed:** `gate-management.md` (now `## Gates` in `orchestrator-conventions.md`), `setup-models.md` (now `## Model tiers` in `phase-1-bootstrap.md`), `phase-1-checklist.md`, `phase-2-checklist.md`, `phase-2-feature-dev.md`, `phase-2-single-pass.md`, `guides/e2e-testing-plan.md`, the duplicate `resource/interactive-prototype-process.md`, all `p2sp-*` step files, and per-step Transition Record / Gate Checklist boilerplate.
- **Moved:** `resource/DESIGN.md` → `guides/design-reference.md` (resource/ is not installed).
- **Conventions:** one-line step banner; no clock/credits mandate; session log updated at gates and completion; one session-log path per phase; model tiers resolved once; frontend dispatch contract defined once in `orchestrator-conventions.md`.
- **Design Sprint removed** (`phase-2-design-sprint.md`, `p2-ds-batch-design.md`): Phase 1 Step 5 is now re-enterable for new-release features (batched handoff, same gate); Phase 3 Handoff and the Phase 2 spec-mode rule point to it.
- **Phase 3** is 3 steps (Discover, Prioritise, Handoff; no `impact.md`). **Bug fix** trimmed, Verify gate `soft` unless UI-only, "return to Step 1" contradiction fixed. Unvalidated workflows are marked experimental.
- **CLI:** `CHANGELOG.md` no longer installed; `--force` removes stale files via `.craft-kit-manifest.json`; unknown flags and file targets fail cleanly; harness detection removed; download timeout. Added a kit link-integrity test. Added `LICENSE`.

---

## [0.0.18] - 2026-10-03

**Summary:** Full screen design in Phase 1 (new Step 6) · Phase 2 Step 1b removed · Phase 1 renumbered to 9 steps

---

### Added

- **`kit/steps/phase-1/p1-06-screen-design.md`** — new Phase 1 Step 6 (hard gate). Trigger: Step 5 (Roadmap) approved. Scope: Must + Should features only. Phase A: lists every screen per in-scope feature (pages, modals, drawers, named views, divergent empty/error states), writes per-screen briefs to `docs/specs/<slug>/screens/<screen-name>.md` using `kit/templates/spec-screen.md`. Phase B: prints one batch designer handoff message covering all features (no file created). Phase C: user replies "files" (Path A — `docs/designs/<slug>/<screen-name>.png|jpg|webp|pdf|html`) or "mcp" (Path B — design tool via MCP; `docs/designs/<slug>/design-manifest.json` written with `status: mcp | file_fallback | design_md_fallback`). Phase D: hard gate requiring client/user sign-off on the full design set before Step 7 (Architecture) begins. Skip condition: if `docs/preview/` already covers every screen of every in-scope feature (≤1 simple screen per feature); requires user confirmation. Path A/B logic and wording sourced from `kit/steps/phase-2/p2-ds-batch-design.md`.

### Changed

- **`kit/steps/phase-1/p1-06-architecture.md` → `p1-07-architecture.md`** — renamed; step number updated to 7 throughout; internal "Step 6 research" reference updated to Step 7.
- **`kit/steps/phase-1/p1-07-constitution.md` → `p1-08-constitution.md`** — renamed; step number updated to 8.
- **`kit/steps/phase-1/p1-08-scaffold.md` → `p1-09-scaffold.md`** — renamed; step number updated to 9.
- **`kit/phase-1-bootstrap.md`** — steps table updated: Step 6 Full Screen Design added; architecture/constitution/scaffold renumbered 7/8/9.
- **`kit/phase-1-checklist.md`** — new Step 6 checklist section added; steps 7/8/9 renumbered.
- **`kit/steps/phase-2/p2-01-spec.md`** and **`p2sp-01-full-app-spec.md`** — new rule: add `docs/designs/<slug>/` and `docs/specs/<slug>/screens/*.md` to Inputs; when designs exist, spec records only behavior not visible in designs (acceptance criteria, validation, data constraints, auth flows, errors, edge cases); undesigned screens listed under "Undesigned screens" with `design_md_fallback`; Next Step is Step 2 — Plan unconditionally.
- **`kit/steps/phase-2/p2-04-implement.md`** and **`p2sp-03-implement.md`** — wording "Step 1b" replaced with "Phase 1 Step 6 (or Design Sprint)"; "Step 1b was skipped" replaced with "no `docs/designs/<slug>/` for this screen".
- **`kit/phase-2-design-sprint.md`** and **`kit/steps/phase-2/p2-ds-batch-design.md`** — repositioned: now for Phase 3 releases and features added after Phase 1 that have no designs. Removed claims that Step 1b auto-skips; after sprint, run `phase-2-feature-dev.md` from Step 2 — Plan.
- **`kit/phase-2-feature-dev.md`** and **`kit/phase-2-single-pass.md`** — Step 1b row removed from the steps table and skip-detection section; flow diagrams updated (Spec → Plan directly).
- **`kit/templates/07-architecture.md`**, **`08-constitution.md`**, **`09-scaffold-checklist.md`** — inner step-number labels corrected to 7, 8, 9 respectively.
- **`docs-site/.vitepress/config.ts`** — Phase 1 step rewrites updated (p1-06-screen-design added; p1-07/08/09 for architecture/constitution/scaffold); sidebar labels updated to Step 6 — Full Screen Design, Step 7 — Tech Stack & Architecture, Step 8 — Constitution, Step 9 — Scaffold.
- **`README.md`** — Phase 1 table updated to 9 steps; Phase 1 Step 7 now listed for `research-analyst`.
- **`docs-site/index.md`**, **`docs-site/getting-started.md`**, **`docs-site/guides/existing-projects.md`**, **`docs-site/reference/templates.md`**, **`docs-site/reference/required-skills.md`** — step counts and step references updated throughout.
- **`docs-site/diagrams/*.workflow.json` and `docs-site/public/diagrams/*.html`** — all three workflow diagrams regenerated with Archify. Phase 1 now shows Full Screen Design (Step 6) as its own node with its own gate, plus Architecture-to-Scaffold (Steps 7–9) and the Stack + Rules gates. Phase 2 Standard: Spec node now notes the behavior-delta rule. Phase 2 Single-Pass: Manual Check gate added.

### Removed

- **`kit/steps/phase-2/p2-01b-screen-design.md`** — deleted; screen design now handled in Phase 1 Step 6 (initial build) or Design Sprint (Phase 3 / new features).
- **`kit/steps/phase-2/p2sp-01b-screen-design.md`** — deleted; same rationale.
- **Status:** not yet validated in a test round.

---

## [0.0.17] - 2026-10-03

**Summary:** Phase 3 Iterate — post-release workflow for deciding and committing what to build next, with or without existing ideas.

### Added

- **`kit/phase-3-iterate.md`** — new top-level orchestration file with four steps: Review (soft; records shipped state, evidence, release goal, whether the user has ideas), Discover (soft; Path A captures user ideas, Path B mines deferred/Could rows, feedback, defects, journey-map gaps and an optional market refresh; max 10 evidence-labelled candidates), Prioritise (hard; MoSCoW + sizing, appends a new release block to `docs/roadmap.md` with IDs continuing the sequence, shipped rows untouched), Impact & Handoff (hard only if amendments; checks architecture/constitution/DESIGN against new features, then hands off to `phase-2-feature-dev.md`). Artifacts live under `docs/iterations/<release-slug>/`.

### Changed

- **`kit/steps/phase-2/p2-09-ship.md`** — when no pending features remain, the orchestrator now offers Phase 3 or the bug-fix workflow instead of only "await further direction".
- **`kit/phase-1-bootstrap.md`** — existing-project note points to Phase 3 for post-ship improvement.
- **Status:** not yet validated in a test round (see `testing/testing-log.md`, Open 4).

---

---

## [0.0.16] - 2026-09-28

**Summary:** Session handover — Phase 2 Standard Loop can checkpoint and hand over to a new session without losing state

**Summary:** Session handover — Standard Loop orchestrator can checkpoint, hand over to a new session, and resume without losing state.

### Added

- **`kit/guides/session-handover.md`** — new guide for the Phase 2 Standard Loop orchestrator. Defines three trigger conditions: natural seam (proactive offer after Steps 2, 4, or 6), stress signal (offer at next seam after 3+ steps completed in the session), and user request (execute immediately). Covers pre-write cleanup for mid-step handovers (commit clean tasks, flag restarted ones, update session log status to `blocked`). Includes a capture checklist, a filled `docs/handover.md` template, and a concrete resumption prompt example (mid-Step 5 Converge on `user-authentication`). New-session bootstrap section specifies the three mandatory first actions: read `docs/handover.md` in full, verify every artifact path on disk, then emit the step banner and continue. Explicitly out of scope for Single-Pass users, who use the existing Context Window Management section in `kit/phase-2-single-pass.md`.

### Changed

- **`kit/phase-2-feature-dev.md`** — added "Session Health" section after "Notes on Skills". Defines the three trigger conditions with their distinct behaviors (natural seam and stress signal → offer format with blockquote and wait; user request → execute without offering). Names the three clean-seam steps (2, 4, 6) with rationale for each. Stress-signal heuristic: 3 or more steps completed on the current feature in the current session. References `kit/guides/session-handover.md` for execution.

---

---

## [0.0.15] - 2026-09-23

**Summary:** Design Sprint — batch all-feature spec and design pass to eliminate per-feature designer waits

**Summary:** Design Sprint — batch all-feature spec and design pass before implementation; eliminates per-feature designer waits in multi-feature products.

### Added

- **`kit/phase-2-design-sprint.md`** — new top-level orchestration file. Run once, before any feature implementation, when 2+ features need designer-provided screens. Two steps: DS-1 loops every pending feature from `docs/roadmap.md` and runs Step 1 (Brainstorm & Spec) for each (hard gate per feature; features with an existing `docs/specs/<slug>/spec.md` are skipped); DS-2 (Batch Screen Design) reads all feature specs, emits one combined designer handoff message covering all features, accepts designs via file exports (Path A) or MCP-connected design tool (Path B), validates per-feature coverage, and closes a single hard gate once all features pass. After the sprint, implementation runs via `kit/phase-2-feature-dev.md` on any feature in any order.
- **`kit/steps/phase-2/p2-ds-batch-design.md`** — step file for Design Sprint DS-2. Follows the eight-section template. Phase A builds a combined required-screen list across all features, skipping those already covered in `docs/designs/<slug>/`. Phase B prints one batch designer handoff message (no file created). Phase C selects Path A (file exports) or Path B (MCP). Path A/B execution and manifest logic match `p2-01b-screen-design.md` but operate across all features; manifests written per feature at `docs/designs/<feature-slug>/design-manifest.json`. Phase D hard gate covers all features together. Exception handling includes multi-file design sets, partial designer deliveries, and MCP failures with Path A fallback.

### Changed

- **`kit/phase-2-feature-dev.md`** — added Design Sprint callout in the header prerequisites block. Added "Skip Detection" section before the steps table: if `docs/specs/<slug>/spec.md` exists, Step 1 is skipped (log: `artifact_exists`); if `docs/designs/<slug>/` contains at least one file or a `design-manifest.json`, Step 1b is skipped. Skip column added to the steps table. Flow diagram updated to show the conditional skip branches at Steps 1 and 1b.
---

---

## [0.0.14] - 2026-09-23

---

---

## [0.0.13] - 2026-09-21

**Summary:** Screen design step 1b — spec-to-designer bridge and per-screen visual contract for Phase 2

**Summary:** User-provided screen design step (Step 1b) — Phase 2 now bridges spec to designer with a printed handoff message, accepts designs back via file exports or any MCP-connected design tool, validates coverage, and gives the frontend-developer agent a precise per-screen visual contract at implement time.

### Added

- **`kit/steps/phase-2/p2sp-01b-screen-design.md`** — new Single-Pass step inserted between Step 1 (Full-App Spec) and Step 2 (Plan). Four phases: (A) identify required screens from `docs/specs/spec.md` and any `docs/specs/*/screens/*.md` files; (B) print a designer handoff message to the terminal listing existing files to share (`docs/DESIGN.md` + screen files), required screen names, and artboard/file naming convention — no new document is created; (C) path selection — user replies "files" (Path A) or "mcp" (Path B); (D) hard gate after coverage passes. Path A: user places PNG/JPG/WebP/PDF/HTML in `docs/designs/<feature-slug>/`; orchestrator validates file per screen; DESIGN.md-fallback recorded in session log for any explicitly skipped screens. Path B: user provides design file URL and tool name (Figma, Sketch, Penpot, or any MCP-connected tool); orchestrator verifies MCP connection, checks each artboard is readable, resolves file-fallbacks for unreadable artboards, writes `docs/designs/<feature-slug>/design-manifest.json` (`design_url`, `design_tool`, per-screen `status: "mcp" | "file_fallback" | "design_md_fallback"`). MCP failure after one retry falls back to Path A. Skip condition: all features have one simple screen covered by `docs/preview/`. Session log records `design_path`, `design_url`, `design_tool`.
- **`kit/steps/phase-2/p2-01b-screen-design.md`** — same step scoped to one feature (Standard Loop). Handoff message references `docs/specs/<feature-slug>/screens/*.md`. Path B offers to reuse the design file URL from a previous feature cycle. Manifest written at `docs/designs/<feature-slug>/design-manifest.json`. Each feature cycle runs this step independently.

### Changed

- **`kit/phase-2-single-pass.md`** — Step 1b row added to the steps table between Steps 1 and 2; flow diagram updated with `[1b] Screen Design — user provides design files, coverage validated [hard gate]`.
- **`kit/phase-2-feature-dev.md`** — same additions.
- **`kit/steps/phase-2/p2sp-01-full-app-spec.md`** — Transition Rules → Next Step updated: points to Step 1b when any feature has 2+ non-trivial screens, or Step 2 when the skip condition applies.
- **`kit/steps/phase-2/p2-01-spec.md`** — same update for the single-feature case.
- **`kit/steps/phase-2/p2sp-03-implement.md`** — `docs/designs/` added to Inputs. Design system contract execution rule rewritten: per-screen reference resolved from `design-manifest.json` if present (`status: "mcp"` → agent queries artboard via MCP; `status: "file_fallback"` → image file as input; `status: "design_md_fallback"` → DESIGN.md + preview/ only); no manifest → image file lookup with DESIGN.md fallback; step skipped → DESIGN.md + preview/ for all screens.
- **`kit/steps/phase-2/p2-04-implement.md`** — `docs/designs/<feature-slug>/` added to Inputs; same manifest-based design contract rule applied.
- **`kit/orchestrator-conventions.md`** — Rule 10 extended: screen-specific file from `docs/designs/` must be included in frontend dispatch brief when it exists, in addition to the mandatory `docs/DESIGN.md` + `docs/preview/`.
- **`kit/task-agent-rubric.md`** — both `frontend-developer` routing rows updated to include the screen-specific `docs/designs/` file alongside `docs/DESIGN.md` and `docs/preview/`.

---

## [0.0.12] - 2026-09-20

**Summary:** Mobile stack coverage — D6 expanded with Expo and Flutter options, Push Notifications and OTA Updates additions, and principle-driven pre-flight toolchain check.

### Added

- **`kit/stack-catalog.md`** — D6 (Mobile-first / cross-platform) expanded from a brief note into a full two-option entry. Option A covers Expo / React Native: swap/keep/drop decisions (NativeWind replaces Tailwind, Supabase Auth JS replaces NextAuth), minimum local toolchain (Node ≥18, npm, git, Expo CLI), platform toolchain per target (Android Studio + ADB / Xcode ≥15), iOS-requires-macOS constraint, EAS Build vs Expo Go decision guidance, and account prerequisites. Option B covers Flutter: full-platform-swap warning (Dart replaces TypeScript entirely), keep/drop list, toolchain (`flutter doctor` covers the full check in one pass), platform toolchain per target, and backend pairing guidance.
- **`kit/stack-catalog.md` — Push Notifications section** (Section 3 addition). Expo Push Notifications (recommended for Expo; EAS-managed delivery to APNs + FCM; `expo-notifications` SDK) and Firebase Cloud Messaging / APNs direct (for Flutter via `firebase_messaging`, or bare React Native needing full delivery control).
- **`kit/stack-catalog.md` — Over-the-Air Updates section** (Section 3 addition). Expo EAS Update: ships JS bundle fixes to installed apps without App Store / Play Store review; stable limitation note that native code changes require a full store release.

### Changed

- **`kit/steps/phase-1/p1-08-scaffold.md`** — pre-flight toolchain check (Execution Rule 1) rewritten from three hardcoded stack-specific tables to a principle-driven approach: read the chosen stack from `docs/architecture.md`, cross-reference the `Minimum local toolchain` and `Requires:` fields in `kit/stack-catalog.md` (Section 1 for baseline, D6 for mobile), and run `<tool> --version` for each identified tool. `git` is always checked first regardless of stack. Eliminates the need to maintain per-stack check tables in the step file as new stacks are added. Rule 1.5 updated to include Expo EAS in the account prerequisites list. Two new Exceptions added: iOS-requires-macOS (Windows/Linux users must use EAS Build or a remote Mac; proceed Android-only locally), and Android emulator not started (`adb --version` passing ≠ emulator running; prompt user to create and start an AVD if `adb devices` is empty at smoke-test time).


---

## [0.0.11] - 2026-09-20

**Summary:** Platform handling — Step 1 scope gate, Step 3 multi-platform prototype scoping, kickoff template refactor

**Summary:** Platform handling — gap fix for platform constraint across Step 1, Step 3, and kickoff template; multi-platform prototype scoping.

### Changed

- **`kit/steps/phase-1/p1-01-ideation.md`** — "Platform selection (web / mobile / desktop)" added to Out of Scope list. Scope Boundary extended: if the user names a platform, record it verbatim in Known Constraints as a preliminary signal only; Step 6 is the gate where platform is evaluated and the human explicitly confirms it.
- **`kit/steps/phase-1/p1-03-prototype.md`** — new "Platform acknowledgment" Execution Rule (first action). Reads `docs/idea-brief.md` Known Constraints and applies four cases: (1) no platform declared — proceed silently; (2) web only — proceed silently; (3) single non-web platform — emit acknowledgment that HTML prototype does not commit to that platform; (4) multiple platforms declared — identify the primary, build prototype for primary only, note deferred platforms in `prototype-brief.md` under a "Deferred Platforms" heading. Viewport rules added: mobile → `max-width: 390px` + large touch targets; desktop → `max-width: 1280px`; web default — unconstrained.
- **`kit/templates/phase-1-kickoff.md`** — refactored for clarity. Header comment rewritten as a two-option guide (Option A: AI-assisted fill; Option B: self-fill). "What You Already Have" checkbox section removed. "Hard Constraints" section retained (renamed from "Constraints"); examples tightened. New "Market Research — Step 2" section added with explicit run/skip decision field. "Existing Context" section added (replaces "Other existing assets"). Section comments trimmed throughout.

---

---

## [0.0.10] - 2026-09-19

**Summary:** Provider-agnostic model tiers — capability tiers replace Anthropic model names; AI-driven MODELS.md setup for any provider

**Summary:** Provider-agnostic model configuration — capability tiers replace hardcoded Anthropic model names; AI-driven setup writes `docs/MODELS.md` for any provider.

### Added

- **`kit/setup-models.md`** — new file. Orchestrator-internal instructions, not a user-facing prompt. When `docs/MODELS.md` is absent, the orchestrator reads this file and runs the setup conversation automatically — the user never references it directly. The AI identifies its own provider and available models, maps them to the three capability tiers (`capable` / `balanced` / `fast`), writes `docs/MODELS.md`, and waits for user confirmation. No hardcoded model names in the kit; the AI running the session is the authority on what it has access to.
- **`kit/templates/MODELS.md`** — new blank schema template. Fields: provider, setup date, one model per tier, optional per-step override table. Copied to `docs/MODELS.md` by setup; editable at any time.

### Changed

- **All 23 step files** (`kit/steps/phase-1/p1-01` through `p1-08`; `kit/steps/phase-2/p2-01` through `p2-09` and `p2sp-01` through `p2sp-07`) — `Model:` field renamed from provider-specific values (`opus`, `sonnet`, `haiku`) to capability tiers (`capable`, `balanced`, `fast`). `none` retained for human-only steps (manual check). Tier definitions: `capable` = complex reasoning and irreversible decisions; `balanced` = implementation, planning, analysis; `fast` = mechanical tasks, routing, git operations.
- **`kit/orchestrator-conventions.md`** — new Rule 0 added before the existing numbered rules: before emitting the step banner, read `docs/MODELS.md`, resolve the step's tier to a model name (checking per-step overrides), and include it in the banner as `[tier → model-name]`. If `docs/MODELS.md` is absent, stop and run `kit/setup-models.md` first. Step banner format updated: `Model: [opus / sonnet / haiku]` → `Model: [tier → model-name]`.
- **`kit/phase-1-bootstrap.md`** — new "Model Setup" section added before Step 1. If `docs/MODELS.md` is absent, the orchestrator reads `kit/setup-models.md` and runs setup inline before doing any other work. User experience: say "Start Phase 1" — model setup happens automatically if needed, then Step 1 begins.
- **`kit/phase-1-checklist.md`** and **`kit/phase-2-checklist.md`** — new first item in Universal section: read `docs/MODELS.md` and resolve this step's tier to a model name before emitting the step banner. Step banner checklist item updated to include `[tier → model-name]` format.
- **`README.md`** — line 12 updated: removed "Works with Claude Code, Cursor, Gemini CLI, and any harness that supports multi-agent dispatch" (misleading); replaced with accurate provider-agnostic statement and reference to model setup. Required Skills table updated: added "Tier it runs on" column; skills note updated to clarify skills enhance consistency but are not hard requirements.

---

---

## [0.0.8] - 2026-09-18

**Summary:** Stack catalog rewrite, release notes separation, per-screen design brief template, kit/ gitignore

### Added

- **`kit/templates/spec-screen.md`** — new template for per-screen product documentation. Code-agnostic design brief covering Identity, Purpose, Access Control, Entry Points, Content & Data (displayed content / user actions / computed values), Layout & Structure (page structure / key UI elements / responsive behavior), Interactions, States (loading / empty / error / edge cases), Navigation Out, Design Notes, Acceptance Criteria, and Open Questions. Intended for features with 2+ non-trivial screens; filled copies live at `docs/specs/<feature-slug>/screens/<screen-name>.md`. Replaces the raw `TEMPLATE.md` that was ported from another project.
- **`RELEASE_NOTES.md`** — new file at repo root. User-facing release notes written here before triggering `release-trigger.yml`; becomes the GitHub release body. Automatically reset to a template comment after the release PR merges. Separates user-facing "what's new" from the technical file-level CHANGELOG.
- **`.github/workflows/release.yml`** — "Generate release notes" step rewritten: reads `RELEASE_NOTES.md` directly instead of awk-extracting from `kit/CHANGELOG.md`; commit-message fallback retained for when the file is empty.
- **`.github/workflows/release-trigger.yml`** — new "Reset RELEASE_NOTES.md for next release" step added after tag push; writes the template comment back to `RELEASE_NOTES.md`, commits, and pushes on the release branch so the reset lands via PR merge while the tag commit retains the release content.

### Changed

- **`kit/steps/phase-1/p1-04-design.md`** — complete rewrite. AI generation path removed. Step now has five sequential phases: (A) guide user to provide `docs/DESIGN.md` from getdesign.md or freedesignmd.com with a hard stop until confirmed; (B) orchestrator-run quality validation against 7 criteria (overview, color tokens, typography scale, spacing, core components, responsive breakpoints, minimum file length) with specific failure reporting and re-validation loop; (C) orchestrator builds `docs/preview/` directly as HTML + CDN Tailwind (no subagent dispatch; design-taste-frontend skill pre-flight check applied before writing; mock data from prototype-brief.md; opens as `file://`); (D) review and feedback loop — DESIGN.md changes trigger re-validation and rebuild, preview-only fixes are applied directly, no iteration cap; (E) hard gate always. Overview Agent/Skill line updated to "Orchestrator (direct)".
- **`kit/phase-1-checklist.md`** — (1) Step 4 section replaced: removed old skip-entirely logic and AI chosen branch; new section has four BLOCK checkpoints: file-present check, 7-criterion quality validation checklist, UI preview artifact verification (`index.html` + CDN Tailwind tag), and feedback loop instructions; hard gate summary updated. (2) Step 6 Stage 1 checklist item updated from "surface 2–3 options" to "apply Deviation Triggers and walk Additions Catalog"; Stage 2 item updated to reflect "full proposed stack with per-deviation rationale"; Step 8 Requires lookup item updated to reference Section 1 baseline toolchain and per-addition `Requires:` fields.
- **`kit/templates/05-design-system.md`** — AI path language removed throughout. Title updated to Step 4. Introductory callout table (Import / AI paths) removed. Metadata `Source` field rewritten as a plain file-origin note. "Import Path — Extraction Checklist" section rewritten as a standalone "Validation Checklist" (no conditionals, no path references). Section 1 Design Overview comment simplified. Section 8 Finalized Mock Reference comment updated to reference `docs/preview/`. Gate Checklist updated: "Mock reflects finalized direction" item references `docs/preview/`; AI path orphan-component item replaced with a `docs/preview/` approval item.
- **`kit/phase-1-bootstrap.md`** — Step 4 row description updated from "Create a design system with visual language, components, and UI patterns for the product" to "User provides a DESIGN.md file; orchestrator validates it, then builds a live UI preview with mock data for review".
- **`kit/orchestrator-conventions.md`** — Rule 10 added: any `frontend-developer` subagent dispatch MUST include `docs/DESIGN.md` and `docs/preview/` as explicit inputs; explains consequence of omission (agent invents its own visual language).
- **`kit/task-agent-rubric.md`** — frontend-developer rows updated: both UI-layout and UI-quality rows now note that `docs/DESIGN.md` + `docs/preview/` must be included in every dispatch brief.
- **`kit/steps/phase-2/p2-04-implement.md`** — `docs/DESIGN.md` and `docs/preview/` added to Inputs; new Execution Rule: design system contract required for every frontend dispatch, not conditional on visual-quality signals.
- **`kit/steps/phase-2/p2sp-03-implement.md`** — same: `docs/DESIGN.md` and `docs/preview/` added to Inputs; design system contract execution rule added for both dominant and minority frontend dispatches.
- **`kit/stack-catalog.md`** — complete rewrite. Replaced the six-stack horizontal comparison model with a four-section structure: (1) Canonical Baseline Stack (Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui + Drizzle ORM + Supabase PostgreSQL + NextAuth.js v5 + Vercel); (2) Analysis Protocol — how Step 6 uses the file; (3) Deviation Triggers — six named triggers (D1 self-hosted, D2 heavy realtime, D3 pure SPA, D4 content-heavy/static, D5 document schema, D6 mobile-first) each naming exactly what to swap and what to keep; (4) Additions Catalog — ten problem domains (Auth upgrade, Realtime, Storage, Payments, Email, Search, Background Jobs, Analytics, CMS, AI/LLM) with recommended entries per domain, stability tags, free-tier facts, and guidance on when to add. Orchestrator now defaults to the baseline and layers in additions only when the project roadmap explicitly requires the capability.
- **`kit/steps/phase-2/p2-01-spec.md`** — Outputs section updated to list per-screen docs as an optional second artifact; `Template` field added pointing to `templates/spec-screen.md`; Completion Criteria gains a screen-docs checkbox; References gains `templates/spec-screen.md`.
- **`kit/steps/phase-2/p2sp-01-full-app-spec.md`** — same: Outputs, Template, Completion Criteria, and References updated to reflect optional per-screen companion documents.
- **`kit/steps/phase-1/p1-06-architecture.md`** — Stage 1 Execution Rules rewritten to follow the three-step catalog protocol (Baseline → Deviation Triggers → Additions Catalog); Scope updated from "surfacing 2–3 viable stack options" to "full stack recommendation (baseline + deviations + additions) with rationale"; Completion Criteria updated to match; Exceptions updated to reflect the new model.
- **`kit/steps/phase-1/p1-08-scaffold.md`** — pre-flight rule 2 updated to reference Section 1 baseline toolchain and each addition's `Requires:` field; stale PocketBase-specific row removed from the toolchain check table.
- **`kit/steps/phase-1/p1-01-ideation.md`** — Rule 1 (git init) extended: immediately after `git init`, create `.gitignore` at the project root with `kit/` as the first entry; if `.gitignore` already exists, append `kit/` only if not already present.
- **`kit/templates/09-scaffold-checklist.md`** — Section 1 `.gitignore` checklist item updated to require `kit/` entry present and note it must not be removed by the scaffold agent.

---

---

## [0.0.7] - 2026-09-14

**Summary:** Environment variable gate at Phase 1 close, context window management for single-pass, and E2E test plan template.

### Added

- **`kit/templates/e2e-tests.md`** — new fill-in template for `docs/E2E-TESTS.md`. Seven sections with fixed structure: Overview (totals), Prerequisites Checklist (credentials table, per-service rows), Test Coverage Map (one AC-ID table per feature), External Service Setup (provisioning checklist + verification command + troubleshooting per service), Test Data Requirements, Running the Tests (exact commands + expected output), and Troubleshooting (populated during Step 5b). Gate Checklist at the bottom. Replaces free-form generation from the guide.

### Changed

- **`kit/phase-2-single-pass.md`** — added "Context Window Management" section between Conventions and Steps. Includes a concrete trigger (estimated remaining credits below 20%, or session noticeably slower), a handoff checklist (session log, branch name, three key files on disk), and a copy-paste resume prompt for the new session. Positioned before Steps so the orchestrator sees it before beginning, not after Step 3 is already done.
- **`kit/steps/phase-2/p2sp-03-implement.md`** — added `Context window` entry to Transition Rules → Next Step, pointing to the Context Window Management section in `phase-2-single-pass.md`.
- **`kit/steps/phase-1/p1-08-scaffold.md`** — added Environment Variables Gate as execution rule 4 (between scaffold agent dispatch and smoke test). Gate: (1) reads `.env.example` for required keys; (2) writes `ENV_SETUP.md` to project root with one `### KEY_NAME` section per variable (what it is, where to get it, expected format) — guidance goes to a file, not the terminal; (3) directs user to open `ENV_SETUP.md` and fill `.env`, waits for confirmation; (4) validates every key is present and non-placeholder; blocks until valid. Added to Completion Criteria and Transition Rules / Before Advancing. Prior rules 4–5 renumbered to 5–6.
- **`kit/templates/09-scaffold-checklist.md`** — added Section 7 (Environment Variables) with five checkboxes: `ENV_SETUP.md` written, `.env.example` generated, user confirmation received, no placeholder values, app starts without env errors. Gate / Phase 1 Closeout updated to note Section 7 may be skipped for projects with no external services.
- **`kit/phase-1-bootstrap.md`** — Phase 1 Output Checklist: env item updated to name `ENV_SETUP.md` explicitly. Added hard gate callout after the checklist: Phase 2 session must not open if `.env` is missing, contains placeholder values, or causes startup errors; names the consequence (costly reruns of the full implementation phase).
- **`kit/steps/phase-2/p2sp-05a-e2e-plan.md`** — `Template` field changed from `none` to `kit/templates/e2e-tests.md`. Execution Rules rewritten: orchestrator copies the template to `docs/E2E-TESTS.md` first, then dispatches the agent to fill it — structure is no longer generated from scratch each run. Agent must map every AC ID from the spec; omissions require an explicit reason. Gate Checklist in the template verified before presenting to user. `kit/guides/e2e-testing-plan.md` retained as reference for Supabase-specific provisioning detail.

---

## [0.0.6] - 2026-09-13

**Summary:** User-feedback round — git workflow, language enforcement, file-first review, market research inspiration, backend-developer agent, stack catalog expansion, and single-pass specialist gap fix.

### Added

- **`kit/guides/interactive-prototype-process.md`** — moved from `kit/resource/` into the `guides/` folder so it is included in user installs. `kit/resource/` retains dev-only files (`DESIGN.md`, `step-specification-template.md`).
- **`kit/stack-catalog.md`** — new "Third-Party Services" section with full entries for Clerk (auth), NextAuth.js / Auth.js v5 (auth), Cloudinary (media storage + transforms), Cloudflare R2 (object storage), and AWS S3 (object storage). Quick Reference table extended with a second sub-table.
- **`bin/cli.js`** — `backend-developer` added to `REQUIRED_AGENTS` alongside `frontend-developer` (path: `categories/01-core-development/backend-developer.md`). Appears in manual install instructions and interactive download automatically.
- **`bin/cli.js`** — version stamp written to `<kit-dir>/.craft-kit-version` after every successful install. On `--force` re-install the CLI reads the previous stamp and, when the version differs, emits an upgrade summary (`v0.0.5 › v0.0.6`) plus a direct link to the CHANGELOG instead of the plain "Kit installed" message.

### Changed

- **`kit/orchestrator-conventions.md`** — Rule 8: all AI-generated output must be in English regardless of user's language; exception for product-targeted UI copy only. Rule 9: write every artifact to disk first, then share the file path for review — never print document content in the terminal. During clarifying Q&A, print only the questions, not any draft content.
- **`kit/steps/phase-1/p1-01-ideation.md`** — git init added as the first action of Phase 1; kickoff input path changed to `phase-1-kickoff.md` (project root); Rule to move kickoff into `docs/` after `docs/idea-brief.md` is written; Q&A contract updated to "questions → answers → write file → user opens and reviews → approval"; Rule 4 explicitly states to print only questions during Q&A, no draft content alongside them.
- **`kit/steps/phase-1/p1-02-market-research.md`** — purpose expanded from "validate demand and identify risks" to "discover inspiration and validate demand"; model downgraded from `sonnet` to `haiku`; Scope and Execution Rules extended to require Section 5 (Feature Inspirations) populated with at least 2-3 concrete entries; gate summary now surfaces top inspirations alongside the proceed/pivot/stop decision.
- **`kit/steps/phase-1/p1-03-prototype.md`** and **`kit/phase-1-checklist.md`** — all references to `kit/resource/interactive-prototype-process.md` updated to `kit/guides/interactive-prototype-process.md`; checklist BLOCK instruction updated to file-first review contract.
- **`kit/steps/phase-1/p1-05-roadmap.md`** — Scope and Execution Rules updated: feature inspirations from `market-notes.md` Section 5 must be explicitly evaluated and placed in a MoSCoW tier or rejected with a one-line reason; cannot be silently ignored.
- **`kit/steps/phase-1/p1-08-scaffold.md`** — Phase 1 closeout sequence added: run `/init` to generate `AGENTS.md` (same command across all AI providers), then single `git add -A && git commit` capturing all Phase 1 output. Git repo check simplified — Step 1 now owns `git init`.
- **`kit/phase-1-bootstrap.md`** — output checklist extended with `docs/phase-1-kickoff.md`, `AGENTS.md`, and single-commit verification.
- **`kit/steps/phase-2/p2sp-01-full-app-spec.md`** — Execution Rule updated: write spec to disk first, then ask user to open and review each section before approving.
- **`kit/templates/02-market-notes.md`** — Section 5 (Feature Inspirations) added; existing sections renumbered (Reasons This Might Not Work → 6, Conclusions → 7); gate checklist updated to require inspirations populated.
- **`kit/task-agent-rubric.md`** — `backend-developer` added to Quick Reference table; routing rows for API endpoints, database schema, business logic, and auth now point to `backend-developer` unconditionally. Split-task example updated.
- **`kit/phase-2-single-pass.md`** — "When NOT to use" condition tightened: disqualifier is now a roughly equal domain split (≥30% each), not the presence of any cross-domain task. A small number of out-of-domain tasks (config, migrations, one API route) does not disqualify the single-pass track.
- **`kit/steps/phase-2/p2sp-02-plan.md`** — Plan step now annotates every task with a `Specialist:` field using `kit/task-agent-rubric.md`. Dominant specialist defined as the agent on ≥80% of tasks. Minority tasks (those assigned to a different specialist) collected into a **Minority Tasks** section in `plan.md` with task number, specialist, and dependency position. If minority tasks exceed ~20% of total, the hard gate raises a track-switch recommendation. `kit/task-agent-rubric.md` added to Inputs and References.
- **`kit/steps/phase-2/p2sp-03-implement.md`** — Implement step now dispatches minority tasks to their designated specialist as targeted single-task subagents at the dependency position recorded in `plan.md`; dominant specialist stream is unchanged. In Scope and Execution Rules updated to reflect both dispatch paths.

---


## [0.0.5] - 2026-09-11

### Changed

- **`bin/cli.js`** — `kit/resource/` excluded from user install; directory contains internal development files (`DESIGN.md`, `step-specification-template.md`, `interactive-prototype-process.md`) not needed by kit users.
- **`bin/cli.js`** — agent install path changed from `.claude/agents/` to `.agents/agents/`, co-locating agents alongside skills under a single provider-agnostic `.agents/` tree. Claude Code gate removed — all providers are prompted to download agents.

---

## [0.0.4] - 2026-09-11

**Summary:** Docs-site visual redesign — brand identity, wider content, and diagram embed fixes.

### Added

- **`docs-site/public/favicon.svg`** — CK monogram favicon in copper brand color.
- **`docs-site/public/icons/`** — six hand-drawn SVG icons (phase-1, phase-2-standard, phase-2-single-pass, bug-fix, install, templates) replacing emoji in the homepage features section.
- **`docs-site/public/diagrams/`** — archify diagram HTML files promoted to static assets so they survive VitePress rebuilds and are served in dev mode.

### Changed

- **`docs-site/.vitepress/config.ts`** — `head[]` extended with Google Fonts preconnect + Outfit stylesheet, OG type/title/description meta, and Twitter card meta. `vite.publicDir` pinned to `docs-site/public/` so static assets resolve correctly when `srcDir: '..'`.
- **`docs-site/.vitepress/theme/custom.css`** — full rewrite: Outfit replaces Inter (`--vp-font-family-base`); copper brand palette for light (`#c26a17`) and dark (`#e8924a`) modes replacing VitePress default indigo; `scroll-behavior: smooth`; `.VPDoc .content-container { max-width: none }` lifts the 688 px content cap on all doc pages; `.VPDoc:not(.has-sidebar)` container and content caps also removed; `.grid-3` hover upgraded with tinted shadow and `translateY` lift.
- **`docs-site/index.md`** — six emoji feature icons replaced with `{ src: /icons/*.svg }` image objects; inline `<style>` block removed (styles live in `custom.css`).
- **`kit/phase-1-bootstrap.md`, `kit/phase-2-feature-dev.md`, `kit/phase-2-single-pass.md`, `kit/phase-bug-fix.md`** — diagram iframes updated with `?embed=1` (hides toolbar, removes internal scroll, maximises canvas) and viewport-relative height (`60vh`, `min-height: 480px`); caption updated to reflect embed-mode interaction.

---

## [0.0.3] - 2026-09-11

### Added

- **`bin/cli.js`** — figlet "Standard" ASCII art banner for `CRAFT-KIT` on installer start (bold cyan, generated offline with `npx figlet-cli`).
- **`bin/cli.js`** — full ANSI color UI: inline color helpers (`bold`, `dim`, `cyan`, `bCyan`, etc.) that no-op when stdout is not a TTY; numbered step sections; `✔`/`✖`/`↓` status symbols per agent download; colored quick-start with highlighted paths.

### Changed

- **`bin/cli.js`** — agent install path changed from `~/.claude/agents/` (global) to `.claude/agents/` relative to CWD (project-scoped); prompt and success messages updated accordingly.
- **`bin/cli.js`** — `shell: true` → `shell: process.platform === 'win32'` in `installTasteSkill()`, eliminating the DEP0190 deprecation warning on Unix.
- **`kit/CHANGELOG.md`** — restructured to Keep a Changelog v2 format: version-based `## [X.Y.Z] - YYYY-MM-DD` sections with `**Summary:**` lines; `## [Unreleased]` at top; existing date-title entries migrated into `[0.0.1]` and `[0.0.2]` blocks.
- **`.github/workflows/release-trigger.yml`** — added `summary` input (one-line release summary); CHANGELOG step now promotes `[Unreleased]` → versioned block with summary line and resets a fresh `[Unreleased]`, replacing the previous commit-message-scraping approach.

---

## [0.0.2] - 2026-09-10

**Summary:** Workflow fix — release pipeline stability on first release.

### Fixed

- **`.github/workflows/release.yml`** — pipefail guard and `grep` on first release; install command corrected.

---

## [0.0.1] - 2026-09-10

**Summary:** Kit renamed to CraftKit · Model metadata added to all step files · Phase 2 step file extraction + template refactor.

### Added

- **`Model` field** in the Overview section of every step file — positioned after `Agent/Skill`, before `Trigger`. Values: `opus`, `sonnet`, or `haiku`; `none` for human-only steps.
  - `opus`: p1-01 (Ideation), p1-06 (Architecture), p2-01 (Spec), p2sp-01 (Full-App Spec), p2sp-02 (Plan) — irreversible hard-gate decisions.
  - `sonnet`: all implementation, planning, analysis, and review steps.
  - `haiku`: p2-03 (Assign Specialists), p2-09 (Ship), p2sp-07 (Ship) — mechanical routing and git/PR steps.
  - `none`: p2-08 and p2sp-06 (Manual Check) — human walkthrough; no agent dispatched.
- **`kit/resource/step-specification-template.md`** — canonical template for all step files; defines the eight standard sections (Overview, Scope, Execution Rules, Artifact Rules, Completion Criteria, Transition Rules, Exceptions / Special Cases, References). `Model` field included after `Agent/Skill`.
- **`kit/steps/phase-1/`** — Phase 1 step files moved into dedicated subfolder.
- **`kit/steps/phase-2/`** — 17 new standalone step files extracted from the Phase 2 orchestration files:
  - Standard Loop: `p2-01-spec.md` through `p2-09-ship.md` (9 files)
  - Single-Pass: `p2sp-01-full-app-spec.md` through `p2sp-07-ship.md` + `p2sp-05a-e2e-plan.md` / `p2sp-05b-code-review-e2e.md` (8 files)

### Changed

- **Kit renamed** from "Product Development Kit" to **CraftKit** (`craft-kit` npm package name).
  - `package.json` — `name`, `description`, `bin` key updated.
  - `bin/cli.js` — all user-facing strings and User-Agent updated.
  - `kit/README.md` — title and `npx` install commands updated.
- **`kit/orchestrator-conventions.md`** — step banner format updated to include `Model: [opus / sonnet / haiku]` alongside Skill/Agent and Gate.
- **`kit/README.md`** — beta validation note added to Standard Loop section.
- **All step files** — refactored to the new eight-section template (Phase 1: `p1-01` through `p1-08`; Phase 2: all 17 extracted files; Bug Fix: inline in `phase-bug-fix.md`).
- **`kit/phase-2-feature-dev.md`** — slimmed to orchestration-only format; all step detail extracted to `kit/steps/phase-2/`.
- **`kit/phase-2-single-pass.md`** — slimmed to orchestration-only format; all step detail extracted to `kit/steps/phase-2/`.
- **`kit/phase-1-bootstrap.md`** — steps table gains a Description column.
- **`kit/phase-bug-fix.md`** — three inline steps refactored to the new template; "How to Read" updated.
- **`kit/templates/06-roadmap.md`** — fixed stale reference `p1-06-roadmap.md` → `p1-05-roadmap.md`.
- **All cross-references** updated throughout kit and docs-site to reflect `kit/steps/phase-1/` and `kit/steps/phase-2/` paths.
- **`docs-site/.vitepress/config.ts`** — 17 new step file rewrites; Phase 2 step groups added to sidebar.
- **`docs-site/index.md`** — corrected Phase 1 step count ("nine" → "eight"); corrected Single-Pass step count (7 → 8).
- **`docs-site/reference/required-skills.md`** — corrected skill step references now correctly cite Step 4 (Implement).

### Fixed

- **`kit/session-logging.md`** — Phase 1 template corrected to 8 steps; stale "Tech Research" row removed.
- **`kit/steps/phase-2/p2-07-e2e-testing.md`** and **`p2sp-05b-code-review-e2e.md`** — Issue 25 batch-fix E2E protocol applied: run all criteria first → mark PASS/FAIL/BLOCKED → batch FAILs to implementer → re-run complete suite.

---
