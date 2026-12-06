<!-- Write user-facing release notes here before triggering release-trigger.yml.
     This file becomes the GitHub release body. Keep it concise and user-focused —
     what improved for kit users, not which files changed (kit/CHANGELOG.md tracks that).
     After the release workflow runs, this file resets automatically. -->

**Summary:** The full kit now records your AI conversation, and `report-kit-issue` can scan it for kit problems

- The full kit installs the same audit hooks as the lite kit. Each session is recorded to `docs/audit/` (git-ignored, stays on your machine) with a per-reply `[audit]` tag showing the workflow, step, gate and kind.
- `report-kit-issue` can scan those records for steps that ask the wrong thing, skipped gates, repeated corrections and friction, then draft kit issues. It reads only what is new and never re-reports an issue you already filed or dismissed.
- Opt out with `--no-audit` (applies to both kits).
- Existing projects: run the upgrade (`kit/phase-upgrade.md`, row 9) to add the tag line to your workflow block, and re-install with `--force` to wire the hooks.
