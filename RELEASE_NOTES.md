<!-- Write user-facing release notes here before triggering release-trigger.yml.
     This file becomes the GitHub release body. Keep it concise and user-focused —
     what improved for kit users, not which files changed (kit/CHANGELOG.md tracks that).
     After the release workflow runs, this file resets automatically. -->

Lite kit fixes and existing-project support (issues #100, #101, #102):

- Existing code: if a folder already has source code but no lite docs, the AI runs one Adopt step. It surveys the code, confirms the install, run and test commands by running them, asks only what the code cannot tell, and you approve a brief of what exists. After that, new features and bugs work as in any finished project.
- Small changes: a finished project now has a Tweak path for copy, UI polish and docs inside an existing feature. No new feature ID, no plan, one amendment line in the spec, one commit, and your yes is the only gate.
- Upgrading: `START.md` now explains how to check the installed version, the refresh command (`npx github:KhoaLy2003/craft-kit --lite --force`), what it overwrites, and to commit local edits first.
- Language: the brief has a `Reply language` line that the AI reads in every session and passes to subagents, so you do not have to ask again.
- Parallel branches: new feature IDs come from the latest base branch and open feature branches, and Ship merges the base into your branch first and checks that no feature row, spec section or amendment was lost.
- Audit log: tags use `step=0` for work outside the six steps, one fixed list of `kind` values, and `gate=hard` only on replies that ask for approval. The session-end line also counts tags outside that set.
- Update with `npx github:KhoaLy2003/craft-kit --lite --force` (commit your local edits to `kit-lite/` first).
