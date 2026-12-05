<!-- Write user-facing release notes here before triggering release-trigger.yml.
     This file becomes the GitHub release body. Keep it concise and user-focused —
     what improved for kit users, not which files changed (kit/CHANGELOG.md tracks that).
     After the release workflow runs, this file resets automatically. -->

**Summary:** Cleanup works on full-kit projects that shipped outside Step 7 · `/craft-kit-cleanup` test round on a real full-kit project

- `/craft-kit-cleanup` now handles full-kit projects that shipped work outside Step 7: stale session-log tables, stale handover files, and squash-merged branches are detected and offered for cleanup.
- Finished units in the session log collapse to a single line, including units whose commits already landed on the base branch.
- The Ship step removes the shipped unit's handover file, so it no longer lingers.
