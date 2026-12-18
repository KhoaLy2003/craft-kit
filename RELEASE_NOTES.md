<!-- Write user-facing release notes here before triggering release-trigger.yml.
     This file becomes the GitHub release body. Keep it concise and user-focused —
     what improved for kit users, not which files changed (kit/CHANGELOG.md tracks that).
     After the release workflow runs, this file resets automatically. -->

## Bundled skills in Codex and Claude Code

- Full Kit and Lite Kit now install `report-kit-issue` and `craft-kit-cleanup` where Codex can discover them. Claude Code uses links to the same skill files.
- Upgrading with `--force` migrates the bundled skills from older installs while keeping files you added to the skill folders.
