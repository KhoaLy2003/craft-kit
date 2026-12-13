# Update every installed repo at once (`--update-all`)

**Status:** approved (user chose approach A, 2026-12-13)

## Intent
People use craft-kit in several repos on one machine. Each repo holds a copy of the kit, so each needs its own `--force`. Make one command refresh them all.

## Goals / non-goals
- Goals: one command updates all known installs; discover installs made before this feature; preview without writing.
- Non-goals: multi-machine sync, drift notice (approach B), shared user-level kit (approach C), running the project docs upgrade (`phase-upgrade.md` is an AI step, only reported).
- Anti-goal: silently clobbering something that is not a kit install.

## Approaches
A. Registry + `--update-all` (chosen). B. Version-drift notice (later, optional). C. Shared kit in `~/.craft-kit` (rejected: kit would leave the repo; teammates and CI lose it).

## Design
- **Registry** `~/.craft-kit/installs.json` (`CRAFT_KIT_HOME` overrides; same home as the docs viewer): `[{ root, dir, kind, flags }]`. `root` = install cwd, `dir` = kit folder relative to it, `kind` = `full|lite`, `flags` = persisted subset of `--no-audit --no-hook --no-codex --codex`. Written (de-duplicated by root+dir) after every successful install; failure to write is a warning, never an error. New `bin/registry.js`.
- **`--update-all [--dry-run]`**: for each entry, skip with a reason if the kit folder or its manifest is gone, or its `.craft-kit-version` equals the current version; otherwise re-run this same CLI (`<dir> --force --skip-setup [--lite] <flags>`) with cwd = `root`. Prune dead entries only on a real run. Print one line per repo and a summary; for updated full-kit repos print the `phase-upgrade.md` hint. `--dry-run` writes nothing and lists would-update / up-to-date / missing.
- **`--scan <dir>`**: walk `<dir>` (depth <= 4, skip `node_modules`, `.git`, dotfolders) for folders holding `.craft-kit-manifest.json`; kind from the manifest (`phase-2.md` = full, `step-1-setup.md`/`step-1-idea.md` = lite); register them (root = parent folder). Registers only; update is a separate command. `--scan <dir> --update-all` does both.
- Flags that take no install (`--update-all`, `--scan`) never combine with a target dir; unknown combos exit 1 with usage.

## Constraints
No dependencies, CJS, Node >= 18, Windows + POSIX paths. Never touches `kit/` content. Tests must not write the developer's real `~/.craft-kit` (test files set `CRAFT_KIT_HOME` to a temp dir).

## Left to the builder
Output wording, exact summary layout.
