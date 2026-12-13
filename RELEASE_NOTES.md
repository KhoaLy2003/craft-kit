<!-- Write user-facing release notes here before triggering release-trigger.yml.
     This file becomes the GitHub release body. Keep it concise and user-focused —
     what improved for kit users, not which files changed (kit/CHANGELOG.md tracks that).
     After the release workflow runs, this file resets automatically. -->

**Summary:** One command updates every repo that uses the kit

- New `--update-all` (with `--dry-run` to preview) updates every repo on your machine that has the kit, full or lite, in one go. Installs are remembered in `~/.craft-kit/installs.json`; `--scan <folder>` finds installs made before this release. It refreshes kit files only: open each updated full-kit project and run its project upgrade as before. Updating one project with `--force` works as it always did.
