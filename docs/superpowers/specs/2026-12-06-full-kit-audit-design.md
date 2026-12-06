# Full-kit audit + audit-driven `report-kit-issue` — design

Status: draft (awaiting approval) · Date: 2026-12-06

## Intent
Lite already records each conversation to `docs/audit/` via Claude Code hooks. The full kit has no such record, so nobody can see where real users get stuck in Phase 1/2, bug fix, maintenance etc. Goal: record the same way in the full kit, and let `report-kit-issue` mine those records for kit problems and improvement points, without re-spending tokens on records already read or problems already reported.

## Goals
- Full kit installs the same three hooks (`UserPromptSubmit`, `Stop`, `SessionEnd`), writing `docs/audit/<date>-<session>.md` (git-ignored, quoted, never throws).
- Reply tag carries the workflow: `[audit] workflow=<phase1|phase2|bug|maintenance|adopt|upgrade|onboarding|none> step=<N|0> gate=<none|soft|hard> kind=<kind>`.
- `report-kit-issue` gains an audit-scan mode: the AI reads unscanned audit files directly (user's choice, "B": no pre-filter script) and proposes issues/improvements.
- Never re-scan, never re-report (see Dedupe).

## Non-goals / anti-goals
- No local analysis script (rejected: only catches predefined patterns).
- No auto-posting; every issue still gets redaction + explicit approval.
- Audit content (real prompts) must never leave the machine except as the redacted, approved issue body.
- No change to lite's behaviour; kits stay independent (one project, one kit).

## Approaches considered
1. **Copy lite's recorder into `kit/audit/` with a workflow-aware tag (chosen).** Kits share nothing today; a copy keeps that, tag validator differs anyway.
2. Share one recorder between kits (`bin/` or a common folder): less duplication, but couples the kits and the installer path layout.
3. Make the recorder part of a skill instead of hooks: no installer change, but only records when the skill runs: useless for finding where users got stuck.

## Design
**Recorder.** `kit/audit/record.js` + `kit/audit/package.json` (CJS pin), derived from `kit-lite/audit/record.js`. Tag regex/`KINDS` extended with `workflow`; `end` summary counts missing and off-list tags. Installed with the kit like any file.

**Wiring (installer, `bin/cli.js` + `bin/lite.js` helpers).** Full install (not `--lite`) calls the existing hook-wiring (generalised so it takes the kit's rel path; same exec form with `${CLAUDE_PROJECT_DIR}`), adds `docs/audit/` to `.gitignore`, on by default, `--no-audit` now valid for both kits (`--no-hook` stays lite-only). Invalid `settings.json` → skip with a warning, as lite does. Target must sit under the project root (same rule as skills). Note: both kits use the path `audit/record.js`, so the hook marker matches either; acceptable because one project has one kit.

**Tag instruction.** The full kit has no installer-written CLAUDE.md block; the `## Workflow (craft-kit)` block is written by Phase 1 Step 8 from `kit/guides/conventions-detail.md` → "Project workflow block". Add the tag instruction there. Existing projects get it through a new row in the `kit/phase-upgrade.md` registry (small backfill module) and the Adopt scaffold step. Missing tags are recorded as `(missing)`, never block.

**Skill: audit-scan mode** (new section in `kit/skills/report-kit-issue/SKILL.md`, triggers "scan audit", "find improvements from usage", and an offer when unscanned files exist):
1. List `docs/audit/*.md` and read ledger `docs/audit/.scanned.json`.
2. Skip files fully scanned (see Dedupe). Cap at the 5 newest unscanned per run; ask before continuing.
3. Read each file once; look for kit problems (step asks wrong thing, user corrects AI repeatedly, gate skipped or misreported, wrong workflow/step tags, user confusion, loops) and improvement points.
4. Group findings, run Step 5/6b duplicate checks, redact, show all drafts, one approval round, file approved ones.
5. Update the ledger, including for files with zero findings.

**Dedupe / cost control.** Ledger (local, git-ignored) `docs/audit/.scanned.json`:
`{ "<file>": { "bytesScanned": n, "complete": bool, "findings": [{ "fingerprint": "<kit file>|<step>|<short claim>", "status": "reported|dismissed|drafted", "issue": 123 }] } }`.
- A file whose size equals `bytesScanned` is skipped; a grown file (open session) is read from the offset only.
- Findings with a fingerprint already in any ledger entry are dropped before drafting; `dismissed` stays dismissed.
- Still run `gh issue list --search` (ledger is per machine; other users may have reported it).
- Re-checking against the installed kit text (existing 6b step 1) drops points an updated kit already fixed.

**Skill rule change.** "Never create/edit files in the user's project" becomes "except `docs/audit/.scanned.json`".

## Changes (files)
`kit/audit/{record.js,package.json}` (new), `bin/cli.js`, `bin/lite.js` (generalise wiring), `kit/skills/report-kit-issue/SKILL.md`, `kit/guides/conventions-detail.md`, `kit/phase-upgrade.md` + backfill module (+ `PAGES` entry in `docs-site/.vitepress/config.ts`), `kit/steps/phase-1/p1-08-scaffold.md` only if it restates the block, `README.md`, docs-site install page, `kit/CHANGELOG.md` (`[Unreleased]`, short), tests: new `tests/kit-audit.test.mjs` (add to `package.json` test list), `cli.test.mjs` cases (hooks wired, `--no-audit`, `--force` idempotent, invalid JSON), `kit-consistency` if it flags new files.

## Left to the builder
Exact tag key names/validation details, ledger helper wording in the skill, upgrade module name/number, test fixtures.
