# Cleanup rules: lite kit

Reply in the language on the `Reply language` line of `docs/BRIEF.md`; if missing, in the language a decision in `docs/NOTES.md` names, else English. Files stay in English. Lite keeps few documents: **create no archive folder or new document**; git history is the archive.

## Before the scan

`docs/NOTES.md` → `## Status` must be `complete`. Otherwise a feature is in progress: say so and stop.

## Targets

| Target | What may be cleaned |
|---|---|
| `docs/SPEC.md` | **Compact.** Fold each amendment and tweak line into the criterion it changed, then remove the line. **Remove a line only after every criterion it names states the change**: check each one, show any new criterion text in the proposal, and keep the line when you cannot. **Keep rows with Status `removed`** (Step 2 relies on them so an ID is never reused); their text may be cut to a few words. Every criterion keeps its ID and Status. Fold only what the criterion's own tag or an amendment line says. A criterion that a later criterion or an amendment line says it replaces keeps its text and gains `(superseded by F<n>-AC<m>)`: never infer this yourself, and never write new behavior under an old Status. For long-shipped features, offer to drop `Needs data` and `Errors and edge cases` text that the criteria already state |
| `docs/BRIEF.md` | `Later` ideas that were built or that the user drops; `Assumptions` the user now confirms (move the fact to its section). **Never remove or renumber a Features row**: new IDs are taken from this table |
| `docs/NOTES.md` | rewrite into the sections of the kit folder's `START.md` → Notes (move `Later` ideas to the brief). May go: finished task lists, verify and ship logs whose results the spec Status already holds, superseded next actions, older `Plan:` lines, open issues that code or git shows resolved. Always keep `## Status`, `## Next action`, the current `Base:` line (Step 6 reads it) and the newest `Plan:` line. Decisions and open issues follow **What NOTES must keep** below |
| `docs/PLAN.md` left behind after `complete` | follow the kit folder's `step-6-ship.md` item 3 (the plan must be committed before it is deleted). Committing needs the user's yes |
| `docs/SHIP-CHECKLIST.md` | items whose evidence path or command no longer exists |
| `README.md` | report stale commands; change only lines the user approves |
| `CLAUDE.md`, `AGENTS.md` (outside the kit block) | duplicate or outdated lines |
| `docs/audit/` (git-ignored, **permanent**) | recordings older than 30 days, or the age the user names, and `.errors.log`. Ask for this separately and show the count and size |

Files in `docs/` that the kit does not create (the user's own) are **keep**.

More than about 8 features in the brief: say the project has outgrown lite and point to the full kit. Do not migrate it here.

## What NOTES must keep

The kit folder's `START.md` → Notes sets what may be removed and what is never dropped; read it first. A longer file is fine. In addition:

- Every entry under any `Decisions` heading stays, merged and reworded shorter, unless the brief or spec already states it.
- A decision, waiver or unverified check recorded inside a log section moves to `Decisions` or `Open issues` before the log goes.

With the proposal, list **every removed decision, waiver and open issue**, each with where it still lives (file and ID) or the evidence it is resolved. One with neither is not removed. Search the brief and spec to confirm; do not assume.

## After the spec is compacted

The spec stays `Status: approved`. The user's yes at the gate is the approval: add one line under `## Amendments`: `- YYYY-MM-DD compacted, approved by the user`.

## Checks after applying

1. Every criterion ID that existed before is still a row in `docs/SPEC.md`.
2. Every Features row of the brief is still there.
3. `docs/NOTES.md` still has `## Status` `complete`.
4. Compare the old and new `docs/NOTES.md` (`git diff`): each removed decision, waiver and open issue is on the approved removal list. Restore any that is not. State the result of this comparison in the report.
