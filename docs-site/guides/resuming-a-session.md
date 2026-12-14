# Resume a workflow

Open a fresh AI session in the same project folder or checkout. For Full Kit, send:

```text
Start using kit/START.md.
```

Send the resumption prompt it prints. The router checks `docs/handover.md` and the session logs to find the first unfinished step. When there are several unfinished runs, it asks which one to resume.

For Lite Kit, use `Start using kit-lite/START.md.` It reads the next action from `docs/NOTES.md`.

## Pause at a checkpoint {#when-the-ai-offers-a-handover}

In Full Kit, say `hand over` when you want to pause. The AI offers this option at safe points between steps. If work is still in progress, the AI prepares a consistent checkpoint before saving it.

## What the AI saves

The handover records the workflow, the current step, the artifacts on disk, any unfinished work, and the next action in `docs/handover.md`. On resumption, the AI checks those artifacts, marks the step in progress in the session log, and clears the handover. If a file is missing, ask the AI to check what is actually on disk.

## Use a saved prompt directly {#resuming}

You can paste the **Resumption Prompt** from the end of `docs/handover.md` as the first message in the new conversation. See the [handover format](/guides/session-handover#handover-document) for details.

### If you left without a handover

Use the Full Kit starter prompt above. It can resume from the session log and saved artifacts. During Phase 1 or Adopt, keep the same checkout so the AI can see files saved before the final commit.
