**Summary:** The conversation audit now also records Codex sessions; one command updates every repo that uses the kit

- New `--update-all` (with `--dry-run` to preview) updates every repo on your machine that has the kit, full or lite, in one go. Installs are remembered in `~/.craft-kit/installs.json`; `--scan <folder>` finds installs made before this release. It refreshes kit files only: open each updated full-kit project and run its project upgrade as before. Updating one project with `--force` works as it always did.

- Projects that use Codex now get the same `docs/audit/` record as Claude Code, in both the full and the lite kit. Run the same install or `--force` update command as before: the installer detects Codex (a `.codex/` folder in the project, or Codex installed on your machine) and writes `.codex/hooks.json` for you.
- Two one-time steps in Codex: the project must be a git repository, and you review and trust the three new hooks with `/hooks`. The installer prints both reminders. Restart any open Codex session afterwards.
- Sessions opened in a subfolder of the project now record at the project root.
- `--codex` forces the Codex hooks when Codex is not detected (for example when installing from CI); `--no-codex` skips them; `--no-audit` still turns the whole audit off.
