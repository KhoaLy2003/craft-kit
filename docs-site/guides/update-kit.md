# Update CraftKit

## Update the installed kit

Run the command for your installed kit from the project root. The installer refreshes files it ships and removes obsolete shipped files tracked by the previous manifest. Commit any edits to shipped files first.

::: code-group

```bash [Full Kit]
npx github:KhoaLy2003/craft-kit --force
```

```bash [Lite Kit]
npx github:KhoaLy2003/craft-kit --lite --force
```

:::

For a custom install folder, pass that folder as the target again. Reuse any install flags you want to keep, such as `--no-audit`. See the [CLI reference](/reference/cli).

## Update Full Kit project documents

Refreshing the kit files and migrating project documents are two steps. If the installer reports missing documents or the project uses older kit docs, open the project in your AI tool and send:

```text
Run the project upgrade using kit/phase-upgrade.md.
```

The [Project Upgrade workflow](/phases/upgrade) detects which migration modules apply. Check the [changelog](/changelog) for changes in the installed version.

## Update several projects

Preview recorded installs, then update them together. This handles Full Kit and Lite Kit installs and reapplies the audit and wiring flags saved in the registry.

```bash
npx github:KhoaLy2003/craft-kit --update-all --dry-run
npx github:KhoaLy2003/craft-kit --update-all
```

To find installations missing from the registry, run `npx github:KhoaLy2003/craft-kit --scan <folder>`. Scanning detects the installed kit but cannot recover the flags originally used. After the update, run Project Upgrade in each Full Kit project named in the output.
