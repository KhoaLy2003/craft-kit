# CraftKit CLI reference

Run `npx github:KhoaLy2003/craft-kit --help` for the full option list. For the first install, see [Getting Started](/getting-started).

## Install options

| Option | Effect |
| --- | --- |
| `<target>` | Install to this folder. Defaults to `./kit` or `./kit-lite`. A Lite target must be directly inside the working directory. |
| `--lite` | Install Lite Kit. A project uses either Lite or Full Kit. |
| `--force` | Refresh an existing install and prune obsolete shipped files if an old manifest is present. |
| `--skip-setup` | Skip Full Kit's interactive skill setup or printed setup instructions. File copy, bundled skills, and default audit wiring still apply. |
| `--no-audit` | Skip conversation audit hook wiring and its ignore entry. |
| `--no-hook` | Skip the Lite workflow block in project instruction files. |
| `--codex` / `--no-codex` | Force or skip Codex audit hook wiring. `--no-audit` takes precedence. |
| `--update-all` / `--dry-run` / `--scan <folder>` | Manage installs across projects. See [Update CraftKit](/guides/update-kit#update-several-projects). |

## What the installer writes

| Path | When and why |
| --- | --- |
| `kit/` or `kit-lite/` | Workflow files, templates, installed version, and manifest. |
| `.agents/skills/` | Bundled `report-kit-issue` and `craft-kit-cleanup` skills for both kits when installed inside the project directory. Codex discovers them here. The install folder's `.craft-kit-skills.json` tracks the files and Claude Code links. |
| `.claude/skills/` | Claude Code links to the bundled skills in `.agents/skills/`. `--force` migrates tracked copies from older installs and preserves user-added files in those folders. |
| `.claude/settings.json` and `.gitignore` | For installs inside the project directory, Claude Code audit hooks record prompts and replies in local, git-ignored `docs/audit/` unless you supply `--no-audit`. An invalid settings file is left untouched. |
| `.codex/hooks.json` | Audit hooks when Codex is detected or `--codex` is supplied and audit is enabled. Trust the hooks once from `/hooks`. |
| `CLAUDE.md` and existing `AGENTS.md` | Lite Kit's marked workflow block, unless you supply `--no-hook`. |
| `~/.craft-kit/installs.json` | A best-effort local registry used by [Update CraftKit](/guides/update-kit#update-several-projects). |

In a terminal, Full Kit can offer to install third-party skills. See [Skills & Agents](/reference/required-skills) for the setup and per-workflow requirements. See [Lite Kit conversation audit](/guides/lite-kit#conversation-audit) for recordings and the audit viewer.
