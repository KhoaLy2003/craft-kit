# Log Collapse — archive shipped units out of the session log and the E2E doc

> **Status: experimental — not yet validated in a test round.**
>
> **Use once per project** whose `docs/phase-2-session.md` or `docs/E2E-TESTS.md` still carries the full text of features that already shipped (built on a kit version before Ship collapsed units), or shipped units that still keep a steps table above their `Outcome:` line. New projects never run this: Phase 2 Step 7 collapses each unit as it ships.
>
> Output: each shipped unit's text moved unchanged to `docs/archive/`, with a short stub left in place. Nothing is deleted; no other document is touched.

Universal rules: `kit/orchestrator-conventions.md`.

## Limitations (read before running)

- **Shipped units only.** Step 1 says which units are shipped. A unit in progress is never touched; its overlong notes and Run Log rows are reported, not edited.
- **Move, never rewrite.** The archive file holds the original text verbatim. The stub carries only facts found in that text or in `docs/backlog.json`; an item neither settles is `unknown`.
- **Shared rules** (nothing invented, code beats docs, monorepo): `kit/phase-upgrade.md` → Shared module rules.
- **No backfill of new columns.** The E2E `Evidence` column and the one-line Run Log rule apply to new blocks and rows from the next feature on; existing rows are archived, not reformatted.

## How to start

Send this to your AI, from the project root:

```text
Run the log collapse using kit/phase-log-collapse.md.
```

What to have ready: `docs/phase-2-session.md`, `docs/E2E-TESTS.md` (either may be absent), `docs/backlog.json`.

## Steps

| # | Name | Gate | Model | Output |
|---|---|---|---|---|
| 1 | Preflight & detect | none | fast | Shipped units listed; lint growth warnings shown |
| 2 | Propose | none | balanced | Stub and archive path per unit, in chat |
| 3 | Review | hard | balanced | User decision per unit |
| 4 | Write & verify | none | fast | `docs/archive/phase-2-session/<unit-slug>.md`, `docs/archive/e2e/<feature-slug>.md`, collapsed docs |

## Step 1 — Preflight & detect

1. Run `node kit/scripts/lint-docs.js` and show the growth warnings.
2. List the shipped units: sections of `docs/phase-2-session.md` whose Step 7 row is `complete` or that have a **stale table** (below), plus features with a `shipped` event in `docs/backlog.json` that have a block in `docs/E2E-TESTS.md`. Include **table stubs**: sections with an `Outcome:` line under a steps table whose rows are all `complete` or `skipped`. Stop if there is neither. Sections whose heading carries a feature id (for example `levels-xp (F24)`) keep the full heading text; the archive file name is the slug.

**Stale table** (shipped outside Step 7): unfinished rows and no `Outcome:` line, every feature of the unit has `status: shipped` and a `shipped` event, and the branch the section names, if it still exists, gets no `+` line from `git cherry <base branch> <branch>` (conventions rule 17). The unit's features are the IDs on its `Scope:` line (`F01–F11` is inclusive), else the IDs in its heading, else the feature whose lowercase kebab-case name is the heading; no match means not shipped. A branch with `+` lines may have been squash-merged: ask the user, and treat it as merged only on a yes. A `## Step …` heading with no steps table is not a unit: it belongs to the unit above it and moves with it.

## Step 2 — Propose

One read-only general-purpose agent dispatch carrying `PROJECT_ROOT`; it writes no files and returns, per shipped unit:

- the archive paths: `docs/archive/phase-2-session/<unit-slug>.md` and, when the unit has an E2E block, `docs/archive/e2e/<feature-slug>.md`;
- the session stub: the `## <unit>` heading and the `Outcome:` line of `kit/steps/phase-2/p2-07-ship.md` section 4, followed here by `Archive: <path>`. The PR reference comes from the `shipped` event's evidence; the counts from the section's E2E row or the E2E block's Status column; each missing item is `unknown`;
- the E2E stub (same Ship section), replacing the block and moving the unit's Section 8 rows (rows whose Scope names the feature) to the archive;
- for a table stub: the same section without its table, keeping its `Outcome:` lines. When no `Outcome:` line names an existing archive file, archive the section first;
- the size of each file before and after.

Unit-level Run Log rows that name several features go to the archive of the first feature they name, and the stub list says so.

## Step 3 — Review (hard gate)

Show the table: unit, session KB before → after, E2E KB before → after, the Outcome line. Mark each stale table and name its unfinished rows: collapsing it accepts that those steps will not be run. Ask per unit: **collapse / skip**. Say that nothing is lost: the full text moves to `docs/archive/`, which stays in git history and is never read automatically.

Gate summary: *"[n] shipped units, about [x] KB in the session log and [y] KB in the E2E doc, would shrink to about [x2] and [y2] KB. Collapse them all, or name a unit to skip?"*

## Step 4 — Write & verify

1. Per approved unit, write the archive file first (text unchanged), then replace the section or block with its stub. **Never overwrite an existing archive file:** a table stub that already has one gets only the section replaced; any other unit whose archive path is taken (a slug reused for a later cycle) appends its text below the earlier one.
2. Re-read each archive file and confirm it contains the moved text; if any is short, restore the original text before going on.
3. Re-run `node kit/scripts/lint-docs.js`. The shipped-unit warnings are gone; whatever remains (an in-progress unit's notes, a long line in the E2E doc's static sections) is reported to the user, never edited here.
4. Leave `docs/archive/` out of `.gitignore`; it is committed.

## Completion criteria

- [ ] Every approved shipped unit has an archive file holding its original text
- [ ] The session log and E2E doc hold only stubs for those units
- [ ] Nothing invented in a stub (`unknown` where the text did not settle it)
- [ ] The lint shows no not-collapsed warning for an approved unit

## Exceptions

- **No E2E doc, or no session log:** do the other one; say which is missing.
- **A unit is already collapsed** (heading and `Outcome:` lines only): skip it.
