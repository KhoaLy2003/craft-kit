# Choose Full or Lite Kit

Use **Lite Kit** for a practice app, weekend tool, or script with roughly eight features or fewer. Use **Full Kit** for a product you expect to maintain for real users, especially when it has a backend with real data or needs production standards.

| | Lite Kit | Full Kit |
| --- | --- | --- |
| Workflow | Six steps with approval after each | Phase 1 for setup, Phase 2 for building, plus maintenance workflows |
| Project documents | Brief, spec, temporary plan, notes, ship checklist, and README | Planning, design, architecture, build, and release documents |
| Install folder | `kit-lite/` | `kit/` |

## Install

For Full Kit, follow [Getting Started](/getting-started). For Lite Kit, run this from the project root:

```bash
npx github:KhoaLy2003/craft-kit --lite
```

## Start using Lite Kit {#using-it}

Open the project in your AI tool and describe the first thing you want to build:

```text
I want to build a habit tracker that runs in the terminal.
```

If your AI tool does not load the installed workflow block, or if you used `--no-hook`, send `Start using kit-lite/START.md.` first.

The starter resumes from `docs/NOTES.md` when work is in progress. It can also adopt a small existing codebase, or start a new feature or bug fix in a finished project.

### The six steps

| # | Step | Gate | What happens | Produces |
|---|---|---|---|---|
| 1 | Setup | **hard** | The AI turns your loose idea into a clear brief. It asks one question per message, with **no limit on how many**, until nothing important is a guess: who uses it, what each feature must prove, what is out of scope, stack and commands, data, look, edge cases. It shows the brief as a playback and waits for approval | `docs/BRIEF.md` (approved), `docs/NOTES.md` |
| 2 | Spec | **hard** | A subagent drafts 3 to 6 checkable acceptance criteria per feature; you approve the contract | `docs/SPEC.md` |
| 3 | Plan | **hard** | A subagent drafts one-line tasks in dependency order, each tied to criteria; you approve | `docs/PLAN.md` |
| 4 | Build | **hard** | On `feature/<slug>`, subagents implement the tasks (failing test first for core logic, a real run of each task), one commit per feature. A separate fresh subagent reviews the diff against the spec; gaps and serious findings are fixed | Working code, reviewed |
| 5 | Verify | **hard** | A subagent runs the tests and walks every criterion through the real app and marks it PASS, FAIL or BLOCKED. Then you try the app yourself and approve | Statuses in `docs/SPEC.md` |
| 6 | Ship | **hard** | README from commands that were actually run, notes closed, plan deleted. The AI checks your ship checklist (building it from a scan of the project on the first run) and stops on any item that is not done. You choose: merge, open a PR, or leave the branch | `README.md`, final `docs/NOTES.md`, `docs/SHIP-CHECKLIST.md` |

`hard` stops until you say yes. **No code is written before the brief, spec and plan are approved.**

### Keeping the context small

One session cannot carry six steps. At each gate the AI decides what fits:

- **Subagent** for work that needs no answers from you and reads and writes files: drafting the spec and plan, implementing, reviewing, verifying. The main session keeps only the summary, and the reviewer is independent of the author.
- **New session** for long exchanges or when the session is full of material the next step does not need. The AI recommends it after Setup and after Build, or when three steps have run in one session. You paste one line, `Resume craft-kit lite: read kit-lite/START.md.`; `docs/NOTES.md` carries the state, with no handover file.

Where your AI tool has no subagents, those offers become new-session offers.

### Rules the AI follows

- **Done means run.** A task is done only when its tests pass and the app or CLI was started and the changed path used. The AI reports what it ran and saw. A test it cannot run (no credentials, missing service) goes under *Open issues*, never "passing".
- **Tests for core logic only:** calculations, data handling, parsing, APIs. Not for layout, config or glue.
- **One commit per feature**, `feat:` / `fix:` / `chore:`, on `feature/<slug>`.
- **Few documents.** No logs, roadmaps or per-screen design docs.
- **Your rules first.** Instructions you give in your own settings or in a message override a kit rule where they conflict. The AI says which rule it set aside and notes it in `docs/NOTES.md`.
- **No re-asking.** It reads `docs/` before asking you anything.

### Documents

- **`docs/BRIEF.md`** — about one page: goal, users, stack, commands, data, one-line visual direction, the feature table in build order (each with a "done when"), edge cases, *Later*, *Out of scope* and *Assumptions*.
- **`docs/SPEC.md`** — acceptance criteria per feature, with a Status column filled in at Verify.
- **`docs/PLAN.md`** — task list for the build; deleted at Ship.
- **`docs/NOTES.md`** — resume state, not a log: status, one specific next action, the task checklist, decisions a later session would otherwise re-ask, and open issues, one line each. It is rewritten, not appended: no section per feature or date, and no test or ship logs. Waivers, rule overrides and security decisions are never dropped.
- **`docs/SHIP-CHECKLIST.md`** — what Ship must check before the commit (docs, changelog, config and env, migrations, tests and CI, tracking, PR and release), each item with its evidence. Created at your first Ship from a scan of the project; you keep, correct or drop each item. Any item that is not `pass`, `fixed` or waived by you stops Ship. Without a git remote, PR items are `n/a`.

Resuming after a break needs nothing from you beyond opening a new session in the same folder and saying what you want, or `Start using kit-lite/START.md.`.

---

## Installation details

See the [CLI reference](/reference/cli) for options, bundled skills, and project files the installer writes. Use `/report-kit-issue` for an issue with CraftKit itself and `/craft-kit-cleanup` to review a proposed cleanup of growing project documentation. Both show their proposed actions for your approval.

## Conversation audit

For a learning project it helps to look back at what you asked and what the AI answered. With the audit on, Claude Code hooks run a small recorder (`kit-lite/audit/record.js`) at three moments:

| Hook | Records |
|---|---|
| `UserPromptSubmit` | Your prompt |
| `Stop` | The AI's final reply for the turn, with a one-line tag it was asked to end with: `[audit] step=<0-6> gate=<none\|soft\|hard> kind=<kind>`. `step=0` is work outside the six steps (review, status question, tweak, bug fix); `kind` is one of `clarify, brief, spec, plan, build, fix, review, verify, docs, ship, status, answer`; `gate=hard` only on the reply that asks for approval |
| `SessionEnd` | Turn count, how many replies had no tag, and how many tags used a value outside the allowed set |

Output goes to `docs/audit/<date>-<session>.md`, one file per session, git-ignored. Both sides are stored quoted, so pasted text or code in a prompt or reply can never look like a new record. Only the last line of a reply counts as the tag.

- **Claude Code, and Codex when it is detected.** If the project has a `.codex/` folder or Codex is installed (`~/.codex`), the install also writes `.codex/hooks.json` (needs a git repository); `--codex` forces it, `--no-codex` skips it. Open the project in Codex, run `/hooks` and trust the three hooks once; Codex loads project hooks only for a trusted project. Other tools get the workflow block but no recording. Any tool whose hooks pipe JSON with `session_id`, `prompt`, `last_assistant_message` and `cwd` to `node kit-lite/audit/record.js prompt|stop|end` is recorded the same way.
- **Never blocks the conversation.** The recorder always exits 0. If it cannot record, it notes why in `docs/audit/.errors.log` rather than failing silently.
- **Works the same on every shell.** The hooks use Claude Code's exec form (`node` plus an argument list with `${CLAUDE_PROJECT_DIR}`), so they behave the same under bash, Git Bash and PowerShell. Claude Code substitutes the placeholder itself.
- **Invalid `.claude/settings.json`.** If the file is not valid JSON, it is left untouched, the hooks are skipped, and the AI is **not** asked for audit tags (they would be recorded nowhere). Fix the file and re-run `npx github:KhoaLy2003/craft-kit --lite --force`.
- **Checked at Setup.** Step 1 checks the three hooks and smoke-tests the recorder before any question. Run that check from Git Bash on Windows; quoting with `cmd /c` breaks it.
- **Kept, not shipped.** Ship neither commits nor deletes `docs/audit/`. The files stay on your machine.
- **Any project type.** The recorder ships with its own `package.json` (`"type": "commonjs"`), so it also works in a project whose `package.json` sets `"type": "module"`, such as a Vite app.

---

## One project, one kit

A project uses either the lite kit or the full kit, not both.

- `--lite` is refused in a project that already has the full kit. The full install is refused where the lite kit is installed.
- `--force` does **not** override this. It only updates the same kit.
- The error names what it found (for example `kit/` or `docs/.craft-kit.json` for the full kit, the `craft-kit-lite` block in `CLAUDE.md` for lite) and how to switch.
- Detection looks only at kit-specific signals in the project root, so other projects in a shared parent folder never block an install.

To move a project from lite to full, start a new project folder, or remove the lite kit first (its folder, the `craft-kit-lite` block in `CLAUDE.md` / `AGENTS.md`, and its hooks), then follow [Getting Started](/getting-started). For code that already exists without kit documents, use [Adopt](/guides/existing-projects) with the full kit.

---

## Updating

Follow [Update CraftKit](/guides/update-kit) and select the Lite Kit command.

## Not for production work

The lite kit gives up the Phase 1 document set, design gates, formal end-to-end test documents, and change control in exchange for speed. If the project needs several users, a backend with real data, more than about 8 features, or production standards, use the [full kit](/getting-started) instead. The lite workflow warns once when a project goes past that point and continues only if you insist.

The lite kit's step files are not part of this site. Read them in the repository: [`kit-lite/`](https://github.com/KhoaLy2003/craft-kit/tree/main/kit-lite).
