# Skills & Agents

For most users, getting started requires nothing beyond an AI assistant. Follow [Getting Started](/getting-started); it also covers setup on Windows, macOS and Linux and how to prepare your `DESIGN.md`.

---

## What to install

| Need | Items | If missing |
|---|---|---|
| **Install before Phase 1** | `design-taste-frontend` (prototype and UI polish), `archify` (renders the project's diagrams as HTML) | The AI tells you which step is affected and continues with built-in behavior only after you agree |
| Recommended | The Superpowers plugin skills in the table below | The kit falls back to the AI's general capability |
| Recommended for review | `code-review-and-quality`, `security-and-hardening`, `performance-optimization`, `code-simplification` | Review is shallower |

Skills are instruction sets for a specific task. The kit uses them when they exist. They live in per-tool locations (a plugin, a skills folder such as `.agents/skills/`), which depends on your platform.

**Installer.** `npx github:KhoaLy2003/craft-kit` copies `kit/`, then prints install instructions for the plugin skills. In an interactive terminal it offers to install `design-taste-frontend`, `archify` and the four review skills (`npx skills add <name>`). Run it with `--skip-setup` to skip this. The paths it writes are in [Getting Started](/getting-started#what-the-installer-writes). It also copies the kit's own `report-kit-issue` skill (`/report-kit-issue`) into `.claude/skills/`; this is not an optional add-on and needs no install step. The `craft-kit-cleanup` skill (`/craft-kit-cleanup`) ships the same way, for both kits: run it when `docs/` has grown after many features. It starts only when you call it, lists every change first, and commits nothing. In a tool without slash commands, ask the AI to read `.claude/skills/craft-kit-cleanup/SKILL.md` and follow it.

**Pre-flight.** When Phase 1 starts, the AI checks that the items below are available, using your platform's skill list. It tells you which are missing and which step each affects. The check is defined in `kit/phase-1-bootstrap.md` (*Skills and agents pre-flight*) and repeats for Phase 2.

---

## Skills {#skills}

| Skill | Used in |
|---|---|
| `brainstorming` | Phase 1 Step 1 (ideation); Phase 2 Step 1 (spec) |
| `writing-plans` | Phase 2 Step 2 (implementation planning, including admin features) |
| `subagent-driven-development` | Phase 2 Step 3 (building) |
| `dispatching-parallel-agents` | Phase 2 Step 3 (parallel build tasks) |
| `using-git-worktrees` | Listed in the Phase 2 pre-flight |
| `design-taste-frontend` | Phase 1 Step 3 (prototype build); Phase 2 Steps 2 and 3 (UI quality for new UI work) |
| `archify` | Phase 1 Step 6: renders the entity-relationship diagram plus a small, filtered set of others (system overview, large screen flows, core journeys; at most 6) to `docs/diagrams/*.html`. Phase 2 Step 1: re-renders those an amendment changed. Also used by Adopt. Needs Archify 3 or later for the ER type. Source: [tt-a1i/archify](https://github.com/tt-a1i/archify) |
| `requesting-code-review` | Listed in the Phase 2 pre-flight; not named by any step file |
| `code-review-and-quality` | Phase 2 Step 4 (five-axis review, including admin features). Source: [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |
| `security-and-hardening` | Phase 2 Step 4 (security axis, including admin features) |
| `performance-optimization` | Phase 2 Step 4 (performance axis) |
| `code-simplification` | Phase 2 Step 4 (readability fixes without changing behavior) |
| `finishing-a-development-branch` | Phase 2 Step 7 (shipping) |
| `verification-before-completion` | Phase 1 pre-flight (confirming files were created correctly) |

---

## Agents

At Phase 2 Step 2 the AI looks at the skills and agents installed on your machine, picks the best fit for each task (default: your platform's **general-purpose agent**), and shows its choices for your approval before any code is written. You never address the agents directly.

::: tip Different agent names?
The kit refers to a role, the general-purpose agent, and the AI maps it to whatever your platform calls it (`kit/task-agent-rubric.md` → Resolving the agent). You do not need to edit any file. If your platform has no subagents, the AI says so at the Step 2 gate and offers to run tasks inline.
:::

---

## Minimal Setup (Solo Builder, Small Project)

**Skills:** `design-taste-frontend` and `archify` (the two required ones), plus `brainstorming`, `writing-plans`, `subagent-driven-development`.

**Agents:** the general-purpose agent handles all implementation and review.
