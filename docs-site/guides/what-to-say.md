# Prompt examples

Open your project in your AI tool. With Full Kit, this prompt picks the workflow or finds an unfinished run:

```text
Start using kit/START.md.
```

With Lite Kit, send `Start using kit-lite/START.md.` See [Choose Full or Lite Kit](/guides/lite-kit).

## Start, build, or pause

::: code-group

```text [Start from an idea]
Start Phase 1 using kit/phase-1-bootstrap.md. Here is my idea: <a few sentences>.
```

```text [Build planned work]
Run Phase 2 using kit/phase-2.md.
```

```text [Build feature F12]
Run Phase 2 using kit/phase-2.md for feature F12.
```

```text [Pause and save a handover]
hand over
```

:::

## By situation

| I want to… | Go here for the prompt and what to expect |
| --- | --- |
| Start a product from an idea or requirements | [Start a new product](/guides/phase-1-bootstrap#before-you-start) |
| Build the planned work or one backlog feature | [Build planned features](/guides/phase-2-build#starting-phase-2) |
| Repair something that broke | [Fix a bug](/guides/fixing-a-bug#starting) |
| Add a capability after release | [Add a feature](/guides/adding-a-feature) |
| Bring in existing code | [Use an existing codebase](/guides/existing-projects#adopt-the-main-path) |
| Update a project using an older kit | [Update CraftKit](/guides/update-kit) |
| Continue work in a fresh session | [Resume a workflow](/guides/resuming-a-session) |
| Help someone new to the repo | [Onboard a developer](/guides/onboarding-a-developer) |

## At a gate, reply with… {#at-a-gate-reply-with}

A **hard gate** waits for an explicit decision. Reply `yes` or describe what to change. With numbered decisions, reply `1 yes, 2 no, 3 yes`, or say `approved` to accept every default. If you leave some decisions unanswered, the AI asks about those again.

A **soft gate** gives you a summary and continues unless you ask for a change.
