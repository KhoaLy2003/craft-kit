<!-- Write user-facing release notes here before triggering release-trigger.yml.
     This file becomes the GitHub release body. Keep it concise and user-focused —
     what improved for kit users, not which files changed (kit/CHANGELOG.md tracks that).
     After the release workflow runs, this file resets automatically. -->

Less document buildup after many features (full and lite kits):

- New `/craft-kit-cleanup` skill: lists what in `docs/` it would shorten, archive or delete, waits for your approval, and never commits. Commit your work first and review the diff. Its full-kit rules are experimental: not yet run on a real project.
- Lite kit: `docs/NOTES.md` now has five fixed sections and no per-feature logs; waivers, rule overrides and security decisions are never dropped. An existing `README.md` is updated, not rewritten.
- Full kit (experimental): finished units collapse to one `Outcome:` line in the session logs, routine `intake.md` files are deleted at Ship, and fixed known issues move to `docs/archive/`.
- Update with `npx github:KhoaLy2003/craft-kit --force` (add `--lite` for the lite kit). Commit local edits to the kit folder first.
