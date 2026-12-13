# Getting Started

**CraftKit** is a structured guide you share with your AI assistant. Describe what you want to build, and the AI works through research, design, planning, and building — checking in with you at each important decision.

You don't need to be a developer. Your job is to describe your idea and give feedback at the right moments. Plain terms such as *Must feature*, *gate*, or *scope* are explained in the [Glossary](/reference/glossary).

New to the kit? The <a href="/craft-kit/diagrams/overview.html" target="_blank" rel="noopener">overview diagram</a> shows how the install, Phase 1, Phase 2, and the optional workflows fit together. **Not sure what to say to the AI? After installing, send `Start using kit/START.md.`** It inspects your project and prints the workflow and the exact prompt to run, and does the same when you come back after a break. All the prompts are in [What to Say to the AI](/guides/what-to-say).

---

## What You Need

- **Node.js 18 or later** — for the one-time install command below
- **An AI assistant** you can have an extended conversation with, ideally one that can read files in your project folder
- **A design-system file (`DESIGN.md`)** — Phase 1 Step 3 stops until you provide one. See [Prepare your design-system file](#prepare-your-design-system-file)
- **Skills:** `design-taste-frontend` and `archify` are required for visual work and diagrams; the rest are optional add-ons. See [Skills and agents](#skills-and-agents)

The kit tells the AI what to do; you don't need to figure out how to guide it.

---

## Before You Start

### Open a terminal

A terminal is a text window where you type commands.

- **Windows:** press the Windows key, type `PowerShell`, press Enter.
- **macOS:** press Cmd+Space, type `Terminal`, press Enter.
- **Linux:** open your distribution's Terminal application.

### Check Node.js

```bash
node --version
```

If it prints `v18` or higher, you are set. If the command is not found or the number is lower, download the LTS version from [nodejs.org](https://nodejs.org), install it, close the terminal, and open a new one.

### Make a project folder

A project folder is an ordinary folder that holds everything for one product: the kit, the documents the AI writes, and the code. Create an empty one and move into it:

::::: code-group

```powershell [Windows (PowerShell)]
mkdir my-product
cd my-product
```

```bash [macOS / Linux]
mkdir my-product
cd my-product
```

:::::

Run every command below from inside this folder.

### Give your AI access to the files

The AI has to read `kit/` and your `docs/` folder. Use whichever your tool supports, best first:

1. **File access:** open the project folder in your AI tool (as its working directory or workspace) so it reads and writes files itself. This is the intended way.
2. **Paste:** if your tool cannot read files, paste the contents of each file into the chat when asked. You will have to save the files the AI produces into `docs/` yourself.
3. **Upload:** if your tool accepts attachments, attach the file instead of pasting it.

---

## New Project — Five Steps

### Step 1 — Install the kit

Run this in your project folder:

```bash
npx github:KhoaLy2003/craft-kit
```

This creates a `kit/` folder with all the phase files, templates, and guides. You only need to do this once per project. To update to the latest version later:

```bash
npx github:KhoaLy2003/craft-kit --force
```

`--force` overwrites the files the kit ships; it does not touch files you added yourself. When the version changes, the installer prints an upgrade summary (`v0.0.5 › v0.0.6`) and a direct link to the changelog, and removes kit files the new version no longer ships.

**Several projects on one machine?** Each install is remembered in `~/.craft-kit/installs.json`, so one command updates them all (full and lite kits, with the same `--no-audit` / `--no-hook` / `--no-codex` / `--codex` flags each was installed with):

```bash
npx github:KhoaLy2003/craft-kit --update-all --dry-run   # list what would change, write nothing
npx github:KhoaLy2003/craft-kit --update-all
npx github:KhoaLy2003/craft-kit --scan ~/projects --update-all   # also find installs made before this existed
```

Repos already on the latest version are skipped, and repos whose kit folder is gone are reported and dropped from the list. This refreshes the kit files only: for each full-kit repo it prints, open the project and say "Run the project upgrade using kit/phase-upgrade.md." to bring its `docs/` up to date. It overwrites the kit folder like `--force`, so commit local edits first.

The installer may also offer to set up optional skills and an agent. See [What the installer writes](#what-the-installer-writes) for every path it touches.

### Step 2 — Gather your idea and documents

Phase 1 starts from whatever you have. Any one of these works, and no template or mode is required:

- **Your own documents**: requirements (a BRD, PRD or SRS), tickets, notes, research, decks, a pasted chat, links. Any format. Tell the AI where they are or paste them. It lists every document, tells you what it could not read, copies them into `docs/requirements/` (your originals are never changed), and asks only about gaps and conflicts instead of re-asking what they say. Market research then defaults to skipped.
- **Just your idea**, in a few sentences. The AI asks short questions.
- **The optional kickoff form**, if you would rather answer a list of prompts. Create `docs/`, copy the form in, and fill it in:

::::: code-group

```powershell [Windows (PowerShell)]
mkdir docs
Copy-Item kit\templates\phase-1-kickoff.md docs\phase-1-kickoff.md
```

```bash [macOS / Linux]
mkdir -p docs
cp kit/templates/phase-1-kickoff.md docs/phase-1-kickoff.md
```

:::::

  The form asks for the problem and who has it, the target user, anything you already have (a rough design, tool preferences), hard limits (budget, deadline, must or must not include), and whether to run the optional market research step.

Rough notes are fine — the AI asks follow-up questions before committing to anything. Whatever you supply, it also asks a few fixed questions: how the product is used (screen, API, command line, batch), where it runs, any mandatory language or runtime, and hosting or budget limits.

### Step 3 — Hand the kit to your AI and start

Give your AI `kit/phase-1-bootstrap.md` (see [Give your AI access to the files](#give-your-ai-access-to-the-files)), plus your documents or kickoff form if you have them, then say:

```text
Start Phase 1 using kit/phase-1-bootstrap.md. My documents are at <paths>.
```

or, with only an idea:

```text
Start Phase 1 using kit/phase-1-bootstrap.md. Here is my idea: <a few sentences>.
```

The AI first checks that the skills and agents it uses are available and tells you about any that are missing, then reads what you supplied and works through the eight steps. It announces each step as it starts.

### Step 4 — Review and approve along the way

Phase 1 has five moments where the AI stops and waits for your sign-off before continuing:

| What the AI has done | What you decide |
|---|---|
| Read your documents (or asked its questions), fixed what kind of product this is, and listed which steps your project runs or skips | Is this what you meant? Is every document accounted for? Is the plan of steps right? |
| Designed the look and feel and built one clickable prototype with it *(a product with no screen gets example requests or transcripts instead)* | Does the design and flow match what you had in mind? |
| Built the feature list, build order, and chosen how Phase 2 will run | Is the scope correct? Are the priorities right? |
| Delivered full screen designs for every Must + Should feature *(skipped when the product has no screen, when approved designs already exist, or when every feature has one simple screen the prototype already covers)* | Do the screen designs accurately reflect the product? Approve before any code is written. |
| Picked the tech stack and architecture | Is this the right foundation for what you want to build? |

Two softer steps — market research (when you chose to run it) and the coding rules ("constitution") — show you a summary and move on unless you object. The coding rules are usually approved together with the architecture.

### Step 5 — Move to building

When Phase 1 finishes, the AI gives you an exact message to start the next stage. Copy and paste it into a fresh conversation — the AI tells you what to say, with your project name already filled in.

`kit/` is not committed to git. If you continue on another machine or from a fresh clone, run `npx github:KhoaLy2003/craft-kit` in the project folder again first; the `docs/` files come with the repository.

Phase 2 specs, plans, builds, reviews, and tests the work. It has two hard gates: you approve the **spec** (Step 1) before any code, and you confirm the **Manual Check** (Step 6) before anything ships. To start it, send `Run Phase 2 using kit/phase-2.md.`. Small apps build every Must feature in one cycle; larger products go one feature per cycle. Before anything ships, you walk through the working app yourself and confirm it matches what you asked for.

### If you stop partway

Closing the chat is fine as long as the work is on disk. In a new conversation in the same project folder, send `Start using kit/START.md.` and then the prompt it prints; the AI resumes at the first unfinished step. Details: [Resuming in a New Session](/guides/resuming-a-session).

### Replying at a gate

Answer the decision the AI names. With a numbered list, reply `1 yes, 2 no, 3 yes`, or `approved` to accept every default. More in [What to Say to the AI](/guides/what-to-say#at-a-gate-reply-with).

---

## Prepare Your Design-System File

Phase 1 Step 3 builds a prototype from a design-system file named `DESIGN.md` that you supply and save at `docs/DESIGN.md`. Get it ready before you start so the run does not stop halfway.

**Where to get one:**

- **[getdesign.md](https://getdesign.md/design-md)** — design systems modelled on well-known products. Download one, rename it `DESIGN.md`.
- **[freedesignmd.com](https://freedesignmd.com)** — free design systems. Same steps.
- **A custom file** — fill in the skeleton `kit/templates/03c-design-system.md`; `kit/guides/design-reference.md` shows a complete example. If a site above is gone, search the web for another DESIGN.md source or use this route.

**Beginner route:** you don't need to judge the file in detail. Pick the downloaded design whose look is closest to the products you like, put it in `docs/`, and the AI checks it against seven criteria:

1. An overview of the design personality
2. At least 5 color tokens
3. A typography scale of at least 3 levels
4. A spacing system
5. At least 3 core components
6. At least 2 responsive breakpoints
7. Real content (at least 300 words)

If a criterion fails, the AI tells you which one and why; you fix or replace the file and say "ready". You approve the look when you see the prototype.

---

## Skills and Agents

Skills are instruction sets and agents are specialist workers that some AI tools can load. The kit works without most of them. Two are required for the work they cover: `design-taste-frontend` and `archify`. Install them first (the installer offers to). Where skills live depends on your tool.

The full list, with the step each one is used in and where to get it, is in [Skills & Agents](/reference/required-skills#skills). Two matter most: `design-taste-frontend` (visual work) and `archify` (diagrams).

All work uses your tool's general-purpose agent.

When Phase 1 starts, the AI checks which of these your tool has. If something is missing it tells you which step is affected and continues with the closest built-in behavior only after you agree. Details and install notes: [Skills & Agents](/reference/required-skills).

### What the installer writes

| Path | Written when | What it is |
|---|---|---|
| `kit/` | always | The workflow files, templates, and guides |
| `kit/.craft-kit-version`, `kit/.craft-kit-manifest.json` | always | Installed version and the list of files shipped, used by `--force` upgrades |
| `.claude/skills/report-kit-issue/`, `.claude/skills/craft-kit-cleanup/`, `.craft-kit-skills.json` | when the install folder sits in the folder you ran the command from | The kit's own `/report-kit-issue` and `/craft-kit-cleanup` skills, and the list of skill files it wrote (used by `--force`) |
| `.claude/settings.json`, `.gitignore` entry `docs/audit/` | when the install folder sits in the folder you ran the command from, unless `--no-audit` | Claude Code hooks that record your prompts and the AI's replies to `docs/audit/` (git-ignored, stays on your machine). `/report-kit-issue` can scan these records for kit problems; it never rescans a file or re-reports a finding it already handled. An invalid `settings.json` is left untouched. When Codex is detected (a `.codex/` folder, or `~/.codex`; `--codex` forces, `--no-codex` skips) it also writes `.codex/hooks.json` (trust it once with `/hooks`) |
| `.agents/skills/design-taste-frontend/` | if you accept the skill prompt | Optional skill, installed by the `skills` command |
| `.agents/skills/archify/` | if you accept the skill prompt | Diagram skill, installed by the `skills` command |
| `.claude/skills/`, `skills-lock.json` | if the `skills` command creates them | Per-tool skill locations and a lock file made by that command, not by CraftKit. A tool that does not use these locations ignores them |
| `.agents/skills/code-review-and-quality/`, `code-simplification/`, `security-and-hardening/`, `performance-optimization/` | if you accept the skill prompt | Review skills from addyosmani/agent-skills, installed by the `skills` command |

Skills such as `brainstorming` come from a plugin installed inside your AI tool; the installer prints the instructions but writes nothing for them. Use `--skip-setup` to install `kit/` only.

---

## Costs

Hosted services that a stack may need (databases, hosting, authentication) can charge once you pass their free tier. Check each service's current pricing before you create an account. AI usage is billed or rate-limited by your AI provider; the kit's model tiers (`capable`, `balanced`, `fast`) let you use cheaper models for mechanical steps.

---

## A Small Practice Project?

The full kit is built for products people will use. For a practice project or a weekend tool, install the lighter one instead: `npx github:KhoaLy2003/craft-kit --lite`. It has six short steps, each ending at your approval (Setup, Spec, Plan, Build, Verify, Ship), and you start it by saying "I want to build ...". A project uses one kit or the other. See [Lite Kit](/guides/lite-kit).

---

## Already Have a Project?

Skip Phase 1. Install the kit (`npx github:KhoaLy2003/craft-kit`), then say `Run Adopt using kit/phase-adopt.md.`: the AI reads your code and writes the planning documents Phase 2 needs, and you approve three decisions along the way (architecture, coding rules, baseline feature list). Prefer to write them yourself, or the project already has some kit documents? See [Existing Projects](/guides/existing-projects).

---

## Running a Bug Fix

When something in your shipped app is broken, share `kit/phase-bug-fix.md` with your AI and describe the problem:

```text
Run the bug fix workflow. The problem is: [describe what's wrong and where it happens].
```

You decide at the Assess step: the AI confirms the root cause and the files it will change, and you approve before any code is written. After the fix, the AI verifies it; if the problem shows only in the user interface, you confirm it yourself before anything is committed. See [Bug Fix Workflow](/phases/bug-fix) for the full process. This workflow is experimental.

---

## Adding a Feature or Fixing a Bug

After a release has shipped, open a **new AI session in your project root** (the kit must be installed there, so `kit/phase-maintenance.md` exists) and send:

```text
Run Maintenance using kit/phase-maintenance.md.
```

The AI asks one question: do you want to add a new feature or fix an existing bug? There is no release slug to choose.

**Real-world example.** Your online bookstore shipped its first release. The client now asks for a CSV export of orders. Send the prompt above and answer *add a new feature*.

- **Fix a bug.** The AI prints the prompt for the [Bug Fix Workflow](/phases/bug-fix) and stops. Send it in a new session.
- **Add a feature.** The AI asks what the feature does, who it is for, and what it touches. It then checks the feature against `architecture.md`, `constitution.md`, `data-model.md`, `flows.md` and `DESIGN.md` and tells you whether it fits, extends the data model or flows, or does not fit (in which case you decide whether to amend the document, cut the feature down, or drop it). You approve the intake; the AI writes `docs/specs/<feature-slug>/intake.md`.
- **Register.** The AI adds the feature and its release to `docs/backlog.json` and `docs/roadmap.md`, sets the Phase 2 scope to `feature`, and prints the Phase 2 prompt: `Run Phase 2 using kit/phase-2.md for feature <F-id>.` Send it in a new session to build the feature. Maintenance never writes feature code.

Maintenance needs `docs/backlog.json`, `roadmap.md`, `constitution.md` and `architecture.md`; if `backlog.json` is missing, see [Existing Projects](/guides/existing-projects). See [Maintenance Workflow](/phases/phase-maintenance) for the full process. This workflow is experimental.

---

## Building an Admin Site

Admin features are built through the Maintenance workflow, not a separate one. After Phase 2 has shipped, send:

```text
Run Maintenance using kit/phase-maintenance.md.
```

Choose "add a new feature", then describe the admin feature. Maintenance intake reads `kit/guides/admin-checklist.md` as the reference. Before you start, the app must have shipped through Phase 2, and no unfinished `feature/*` branch may touch the backend areas the admin site needs. The AI proposes the modules and roles and asks you to agree them; the first admin feature is the `Admin Shell`, and modules depend on it. Before Ship, you sign in as each role and walk through the modules yourself. See [Building an Admin Site](/guides/admin-site). This is experimental.

---

## Onboarding a New Developer

When someone joins the project, share `kit/phase-onboarding.md` with your AI and send:

```text
Run developer onboarding using kit/phase-onboarding.md.
```

It works for any project, built with the kit or not. The AI reads your README, setup scripts, `.env.example` (variable names only, never values) and the kit documents that exist, then drafts the guide and marks every fact it could not confirm as `unknown`. You decide at one hard gate: keep, correct, drop, or mark unknown for each doubtful item and each conflict between code and docs. The result is `docs/ONBOARDING.html`, one self-contained page you open in a browser (light and dark mode, side navigation, printable). To update it, send the same prompt again and choose "refresh": your earlier answers are carried over and only changed or new items are asked again. Refresh after a feature changes setup, structure, or conventions, and before each new developer starts. See [Developer Onboarding](/phases/onboarding) for the full process. This workflow is experimental.
