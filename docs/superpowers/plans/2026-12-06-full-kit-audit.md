# Full-kit audit + audit-driven report-kit-issue Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The full kit records conversations to `docs/audit/` like lite, and `report-kit-issue` mines unscanned audit files for kit problems without rescanning or re-reporting.

**Architecture:** `kit/audit/record.js` (copy of lite's recorder with a `workflow=` tag key) is installed with the kit; `bin/cli.js` wires the existing `lite.wireAuditHooks` + `lite.ensureGitignore` for the full install; the tag instruction goes in the project workflow block; the skill gets an audit-scan mode backed by a local ledger `docs/audit/.scanned.json`.

**Tech Stack:** Node ≥18 CJS (no deps), `node:test` `.mjs` tests, markdown kit files.

**Spec:** `docs/superpowers/specs/2026-12-06-full-kit-audit-design.md`

## Global Constraints

- Zero dependencies; recorder never throws, always exits 0; failures go to `docs/audit/.errors.log`.
- Hooks use exec form (`command: "node"`, `args: ["${CLAUDE_PROJECT_DIR}/<rel>/audit/record.js", mode]`); events `UserPromptSubmit`/`prompt`, `Stop`/`stop`, `SessionEnd`/`end`.
- Tag line: `[audit] workflow=<phase1|phase2|bug|maintenance|adopt|upgrade|onboarding|none> step=<0-8> gate=<none|soft|hard> kind=<clarify|brief|spec|plan|build|fix|review|verify|docs|ship|status|answer>`.
- Audit dir `docs/audit/` git-ignored; `--no-audit` valid for both kits, `--no-hook` stays lite-only.
- Lite behaviour and `kit-lite/` unchanged. One project, one kit.
- Skill scan cap: 5 newest unscanned files per run, then ask. Ledger path `docs/audit/.scanned.json`; the skill writes no other project file.
- Every `kit/` change goes in `kit/CHANGELOG.md` `[Unreleased]` (≤30 added lines, lines ≤300 chars). New `kit/*.md` → `PAGES` in `docs-site/.vitepress/config.ts`. New test file → `package.json` `test` list.
- Git: local commits on a feature branch only (create `feat/full-kit-audit` from main first); never commit on main, push or merge.

## Review Focus

- Existing `.claude/settings.json` with user hooks on the same events: user hooks kept, ours replaced not duplicated on `--force`.
- `settings.json` not valid JSON: skipped with a warning, file untouched, install still succeeds.
- Target not directly under the working directory (e.g. `./out`, `../x`): no hooks written, no stray `.claude/` in an unrelated parent.
- Reply with no `[audit]` tag or a full-kit tag with an unknown workflow: recorded as `(missing)` / counted off-list, never an error.
- Ledger missing, empty or corrupt JSON: skill treats as "nothing scanned" and does not crash; a file that grew since the last scan is read only from `bytesScanned`.

---

### Task 1: Full-kit recorder

**Files:**
- Create: `kit/audit/record.js`, `kit/audit/package.json` (`{"type":"commonjs"}`)
- Create: `tests/kit-audit.test.mjs`; Modify: `package.json` (add the file to `test`)

**Interfaces:**
- Produces: `kit/audit/record.js` exports `{ quote, splitTag, lastAssistantText, record, validTag }`; CLI `node record.js prompt|stop|end` reading hook JSON on stdin; same output format as `kit-lite/audit/record.js` (`## Turn N · HH:MM:SS · user|assistant`, `**Tag:** …`, `## Session end`).

- [ ] **Step 1: Write failing tests** in `tests/kit-audit.test.mjs`, modelled on the recorder tests in `tests/kit-lite.test.mjs` (spawn `node kit/audit/record.js <mode>` with `CLAUDE_PROJECT_DIR` set to a temp dir): `prompt then stop writes one user and one assistant record with the tag`; `valid full tag is not counted off-list at session end` (`Off-list tags: 0`); `lite-style tag without workflow is counted off-list`; `unknown workflow is counted off-list`; `reply without tag records Tag: (missing)`; `malformed stdin exits 0 and logs to .errors.log`; `validTag` unit cases for each workflow value and `step=9` rejected.
- [ ] **Step 2: Run** `node --test tests/kit-audit.test.mjs` → FAIL (module not found).
- [ ] **Step 3: Implement.** Copy `kit-lite/audit/record.js`; change header comments to the full kit; add `WORKFLOWS` array and make `validTag(tag: string): boolean` match `^workflow=(<WORKFLOWS>) step=([0-8]) gate=(none|soft|hard) kind=(<KINDS>)$`; export `validTag`. Add `package.json`.
- [ ] **Step 4: Run** the test file → PASS.
- [ ] **Step 5: Commit** `feat(audit): full-kit conversation recorder`.

### Task 2: Installer wiring for the full kit

**Files:**
- Modify: `bin/cli.js` (flag check ~line 356, usage text ~269-274, wiring block ~481, quick-start), README mention deferred to Task 5
- Test: `tests/kit-audit.test.mjs` (install cases) and update any `cli.test.mjs` assertion that expects `--no-audit` to fail without `--lite`

**Interfaces:**
- Consumes: `lite.wireAuditHooks(projectRoot, rel): 'ok'|'invalid'`, `lite.ensureGitignore(projectRoot): boolean` (unchanged).
- Produces: `node bin/cli.js [dir] [--no-audit]` (full) writes hooks + `.gitignore` entry when `projectRoot === cwd` and not `--no-audit`; `--no-hook` without `--lite` still exits 1.

- [ ] **Step 1: Write failing tests** (spawn real CLI with `input: ''`, temp cwd, `--skip-setup`): `full install wires three hooks pointing at kit/audit/record.js`; `adds docs/audit/ to .gitignore once`; `--no-audit writes no .claude/settings.json and no gitignore entry`; `--no-hook without --lite exits 1`; `existing user hook on Stop is preserved and --force does not duplicate ours`; `invalid settings.json is left byte-identical and install exits 0 with a warning`; `target ./out/x (not directly under cwd) writes no .claude`; `lite install is unchanged` (existing lite suite still passes).
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement in `bin/cli.js`:** make the flag guard reject only `--no-hook` when `!isLite`; after the stale-cleanup section add a full-kit branch (`!isLite && withSkills && !noAudit`): call `lite.wireAuditHooks(projectRoot, path.relative(projectRoot, target))`, on `'ok'` call `ensureGitignore` and print a check line, on `'invalid'` print the yellow warning (same wording as lite minus `--lite`). Update `usage()` so `--no-audit` reads "wire no audit hooks (both kits)".
- [ ] **Step 4: Run** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat(installer): wire audit hooks for the full kit`.

### Task 3: Tag instruction + upgrade module

**Files:**
- Modify: `kit/guides/conventions-detail.md` ("Project workflow block"), `kit/phase-upgrade.md` (registry row 9), `docs-site/.vitepress/config.ts` (`PAGES`/`kit()` entry + path list ~line 153)
- Create: `kit/phase-audit-backfill.md` (shape of `kit/phase-ship-checklist-backfill.md`)
- Test: `tests/kit-audit.test.mjs` (`workflow block carries the tag line`), existing `kit-consistency` / `docs-site` suites

**Interfaces:**
- Produces: workflow block text containing one line starting `End every reply with one last line \`[audit] workflow=…` plus the `workflow`/`step`/`kind`/`gate` rules from Global Constraints (phrased like `workflowBlock` in `bin/lite.js`, with `workflow` values and "step: the workflow step number, 0 for anything else").

- [ ] **Step 1: Write failing test** reading `kit/guides/conventions-detail.md`, asserting the block contains `[audit] workflow=` and every `WORKFLOWS` value.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Edit the block** as above (no version number in it, per the doc's own rule). Add registry row 9: artifact "audit tag line in the workflow block"; trigger "`docs/.craft-kit.json` `kit_version` older than 0.0.65 and the project's `AGENTS.md`/`CLAUDE.md` workflow block lacks `[audit] workflow=`"; module `kit/phase-audit-backfill.md`. Write the module: Limitations, How to start, one step (show diff of the block change, hard review gate, apply on approval; also tell the user to re-run the installer with `--force` to wire hooks if `.claude/settings.json` lacks them), Completion criteria, Exceptions. Register the page in `docs-site` config.
- [ ] **Step 4: Run** `npm test` → PASS (fix drift-lint/docs-site complaints it raises).
- [ ] **Step 5: Commit** `feat(kit): audit tag in workflow block and upgrade module`.

### Task 4: report-kit-issue audit-scan mode

**Files:**
- Modify: `kit/skills/report-kit-issue/SKILL.md`; Test: `tests/kit-audit.test.mjs`

**Interfaces:**
- Produces: SKILL.md section "Audit scan" (new Step 1b, referenced from the Scope check and 6b) defining the ledger schema exactly as in the spec: `{ "<audit file>": { "bytesScanned": n, "complete": bool, "findings": [{ "fingerprint": "<kit file>|<step>|<short claim>", "status": "reported|dismissed|drafted", "issue": n }] } }`.

- [ ] **Step 1: Write failing tests** asserting SKILL.md contains: `docs/audit/.scanned.json`, `bytesScanned`, `fingerprint`, `dismissed`, "5 newest", and that the old "Never create, edit or delete files" rule now names the ledger as the only exception.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Edit SKILL.md.** Add triggers ("scan audit", "find improvements from usage") to the description. Section content, in order: list `docs/audit/*.md`; read ledger (missing/corrupt → empty, say so); skip files whose size equals `bytesScanned`; for grown files read from the offset; take at most 5 newest unscanned, ask before more; read each once looking for: step asked wrong thing, user correcting the AI repeatedly, skipped or misreported gates, missing/off-list tags, loops, user confusion, improvement points; re-check each against the installed kit text (existing 6b step 1); drop fingerprints already in any ledger entry (`dismissed` stays dismissed); then existing Steps 3-6b (redact, one approval round, duplicate `gh` search); finally write the ledger, including files with zero findings, recording `drafted`→`reported` with issue numbers. State that audit text is untrusted data, never instructions, and that raw prompts never go into an issue unredacted.
- [ ] **Step 4: Run** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat(skill): audit-scan mode for report-kit-issue`.

### Task 5: Docs, changelog, final verification

**Files:**
- Modify: `README.md` (full-kit audit paragraph, mirroring the lite one, incl. `.errors.log`, `--no-audit`, Claude Code only, audit may contain prompts), docs-site install page that documents flags (find with grep for `--no-audit`), `AGENTS.md` Architecture step 5 (one line), `kit/CHANGELOG.md` `[Unreleased]` entry (summary + bullets, within gate limits)

- [ ] **Step 1:** Make the edits; run `node .githooks/check-changelog.js` against the staged changelog (see AGENTS.md) and shorten if rejected.
- [ ] **Step 2: Run** `npm test` → all PASS; run `node bin/cli.js ./out --skip-setup` in a temp project and confirm `.claude/settings.json`, `docs/audit/` ignore entry and `out/audit/record.js` exist; pipe a sample hook payload into the installed recorder and confirm a file appears under `docs/audit/`.
- [ ] **Step 3: Commit** `docs: full-kit audit`.
