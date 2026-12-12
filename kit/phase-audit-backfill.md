# Audit Tag Backfill — add the audit tag instruction to the project workflow block

> **Status: experimental — not yet validated in a test round.**
>
> **Use once per project** whose `docs/.craft-kit.json` records a `kit_version` older than 0.0.65 and whose `## Workflow (craft-kit)` block has no `[audit] workflow=` line. Projects at 0.0.65 or newer get the line from Phase 1 Step 8 or Adopt Step 7.
>
> Output: one added bullet group in the project's `AGENTS.md` (and `CLAUDE.md` when it carries the block). Nothing else is touched.

Universal rules: `kit/orchestrator-conventions.md`.

## Limitations (read before running)

- **The tag alone records nothing.** The recorder runs from Claude Code hooks in `.claude/settings.json`. Those are written by the installer: re-run the install with `--force` (see How to start) if the file has no `audit/record.js` hooks.
- **Claude Code, and Codex when detected.** The installer writes `.claude/settings.json` hooks, and `.codex/hooks.json` too when a `.codex/` folder or `~/.codex` exists; re-run the install with `--force` (review the Codex hooks once with `/hooks`). Other tools ignore the hooks; the tag line is then just noise the user may drop.
- **Audit files hold your prompts.** `docs/audit/` is git-ignored; nothing leaves the machine unless you approve an issue draft.

## How to start

Send this to your AI, from the project root:

```text
Run the audit tag backfill using kit/phase-audit-backfill.md.
```

If `.claude/settings.json` has no hook that runs `audit/record.js`, also run the installer again from the project root: `npx github:KhoaLy2003/craft-kit --force` (add `--no-audit` to keep the audit off).

## Steps

| # | Name | Gate | Model | Output |
|---|---|---|---|---|
| 1 | Locate & propose | hard | fast | Diff of the workflow block in chat |
| 2 | Write & verify | none | fast | Updated `AGENTS.md` / `CLAUDE.md` |

## Step 1 — Locate & propose (hard gate)

1. Stop if `docs/.craft-kit.json` is absent (point to `kit/phase-adopt.md`) or the block already has an `[audit] workflow=` line.
2. Find the `## Workflow (craft-kit)` block in `AGENTS.md` and `CLAUDE.md`. No block: stop and point to `kit/guides/conventions-detail.md` → "Project workflow block".
3. Take the tag bullets from that section and show the user the diff for each file.

Gate summary: *"Add the audit tag instruction to [files]? [Yes / skip]"*

## Step 2 — Write & verify

1. Insert the bullets at the end of the block, touching nothing outside it.
2. Re-read each file: the `[audit] workflow=` line is present once and the rest of the file is unchanged.

## Completion criteria

- [ ] Each workflow block that existed now has the `[audit] workflow=` line exactly once
- [ ] No other line of those files changed

## Exceptions

- **User declines the audit:** write nothing; the block stays as it is and the recorder marks replies `Tag: (missing)`.
