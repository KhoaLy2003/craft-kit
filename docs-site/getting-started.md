# Getting Started

Install CraftKit in your project folder, then send one prompt to your AI coding assistant. You’ll need **Node.js 18 or later** and an AI tool that can read the project files.

## 1. Choose and install a kit {#step-1-install-the-kit}

Use **Full Kit** for a product you plan to maintain. Use **Lite Kit** for a practice project or a small personal tool. Each project uses one kit.

::: code-group

```bash [Full Kit]
npx github:KhoaLy2003/craft-kit
```

```bash [Lite Kit]
npx github:KhoaLy2003/craft-kit --lite
```

:::

Run the command from the project root. For a new project, create an empty folder and run it there. Full Kit creates `kit/`. Lite Kit creates `kit-lite/`.

## 2. Open your project in the AI tool {#give-your-ai-access-to-the-files}

Set the project folder as the workspace. If your tool only supports chat attachments, share the matching `START.md`, supply the files it asks for, and save its output in the project yourself.

## 3. Send the starter prompt {#step-3-hand-the-kit-to-your-ai-and-start}

::: code-group

```text [Full Kit]
Start using kit/START.md.
```

```text [Lite Kit]
Start using kit-lite/START.md.
```

:::

**Full Kit** reads the project and prints the workflow to run next. Send the prompt it gives you. For a new product, bring a few sentences about your idea or point the AI to requirements you already have.

**Lite Kit** asks about your idea or checks whether there is existing work to resume. You approve the output of each of its six steps. See the [Lite Kit guide](/guides/lite-kit).

## Choose your next step

<a id="prepare-your-design-system-file"></a>

- **New product:** [Start a new product](/guides/phase-1-bootstrap). If it has a visual interface, [prepare `docs/DESIGN.md`](/guides/design-system) for Phase 1 Step 3.
- **Existing code:** [Choose Adopt, Upgrade, or Build](/guides/existing-projects).
- **Back after a break:** [Resume a workflow](/guides/resuming-a-session).
- **Know what you want to run?** [Find a prompt](/guides/what-to-say).

## Install help

Run `node --version` in PowerShell on Windows or Terminal on macOS and Linux. If the command is unavailable or prints a version below 18, install [Node.js LTS](https://nodejs.org/), then reopen the terminal.

<a id="what-the-installer-writes"></a>

See [Skills & Agents](/reference/required-skills) for setup prompts. The [CLI reference](/reference/cli#what-the-installer-writes) lists the files, skills such as `report-kit-issue` and `craft-kit-cleanup`, and conversation audit hooks the installer can add. Already installed? See [Update CraftKit](/guides/update-kit).
