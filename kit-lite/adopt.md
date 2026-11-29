# Adopt — bring existing code into lite

- **Gate**: `hard`
- **Produces**: `docs/BRIEF.md` (Status `approved`, describes what exists), `docs/NOTES.md` (Status `complete`)
- **Template**: `kit-lite/templates/BRIEF.md`

Run once, when the project already has code but no `docs/NOTES.md`. It reads the code instead of asking about it, so the user answers only what the code cannot tell. It writes no code. When it ends, the project is a "finished project" and every later feature or bug goes through `START.md` → Detect → Change.

## Do

1. **Check the fit.** Skim the repo size first. Several users, a backend with real data, or about 8 or more existing features means the project is beyond lite: say so once and point to the full kit (`kit/phase-adopt.md`). Continue only if the user insists.
2. **Survey.** A subagent reads the repo (never `kit-lite/`, `node_modules`, build output or `.git`) and returns at most 15 lines: what the app does and for whom, stack, the install / run / test commands (confirmed from `package.json`, `Makefile`, README or CI, not guessed), existing features as a list, where data is stored, and whether tests exist and pass. The subagent runs the test command once and reports the result. Without subagents, do the survey in the main session.
3. **Ask only the gaps.** One question per message. Never ask what the survey answered. Typical gaps: the goal in the user's words, the reply language (`Reply language` line of the brief), which features matter, known bugs, what is out of scope, and the change the user wants next. Propose a default when there is no preference.
4. **Write `docs/BRIEF.md`** from the template, describing the project **as it is**: one row per existing feature in the Features table, with `Done when` filled from how it is checked today. Mark each row `exists`. Anything inferred goes under `## Assumptions` with the reason. If the user already named the next change, add it as a new row marked `planned` and not `exists`.
5. **Show the brief** as a playback. Apply corrections until the user approves explicitly.
6. **On approval** set the brief's Status to `approved` and create `docs/NOTES.md` from `kit-lite/templates/NOTES.md` with Status `complete` and Next action `Add the next feature or fix a bug via START.md`. If a `planned` row exists, say instead: `Add feature <name>: run Steps 2 to 6`. Run the checkpoint in `START.md` → Context.

## Rules

- Existing code and tests are not rewritten, renamed or reformatted here.
- Do not document internals: no architecture document, per-file notes or API reference. The brief stays about one page.
- Failing existing tests go under `docs/NOTES.md` → Open issues, not fixed here.
- Git: follow `START.md` rule 5 for the folder, but create no branch until a feature starts.

## Done when

`docs/BRIEF.md` is approved, its commands were confirmed by running them, and `docs/NOTES.md` exists with Status `complete`.
