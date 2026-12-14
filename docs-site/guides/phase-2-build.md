# Build planned features with Phase 2

Phase 2 turns your planned features into working code. It runs one seven-step cycle, and you approve at the points where a mistake would be expensive to undo.

Phase 2 needs a finished Phase 1, or an existing project with the planning files in place. See [Existing Projects](/guides/existing-projects) for the files.

## Start Phase 2 {#starting-phase-2}

Open the project in your AI tool and send the prompt Phase 1 gave you, or send:

```text
Run Phase 2 using kit/phase-2.md.
```

You approve the spec, approve the plan, and test the working product at Manual Check. The build produces reviewed code and, when you approve publishing to the configured remote, a pull request.

## Choose a Scope

The roadmap says how Phase 2 runs. Look for `Phase 2 Scope` in `docs/roadmap.md`:

| Scope | What one run builds | Use it for |
|---|---|---|
| `all` | Every Must feature, in one cycle, one pull request | Small apps: one domain, small to medium features, scope known upfront. A "domain" is an area of work needing a different specialist skill or a separate deployable concern; a normal web app with UI and API is one domain. Validated in the test rounds. |
| `feature` | One feature per cycle, in build order | Larger or multi-domain products, and every release after the first. Experimental. |

Phase 1 recommends a scope at the roadmap gate, and you confirm it. You can change it later if a cycle shows the app is more complex than expected; the AI will suggest the switch and wait for your agreement.

## One Cycle

| Step | What the AI does | Your part |
|---|---|---|
| 1. Spec | Writes what the feature must do: acceptance criteria, validation, errors, and edge cases | **Approve the spec** (hard gate) |
| 2. Plan | Splits the work into tasks, assigns specialists, and identifies tasks that can run in parallel | **Approve the plan, specialist assignments, and parallel groups** (hard gate) |
| 3. Implement | Builds on a new `feature/<slug>` branch, never on `main` | Nothing |
| 4. Review | Runs the project's build, lint, typecheck and tests (the Verification Commands in the constitution), checks the code against the spec and any non-functional requirements, and fixes what it finds | Nothing. It is done when the last review shows zero open findings, no acceptance criterion without matching code, and the verification commands pass (failures that existed before the cycle are listed, not blamed on it) |
| 5. E2E | Writes and runs end-to-end tests through the system's real interface (browser, API, CLI or mobile), including a test case for each non-functional requirement that can be tested, and tells you what a prerequisite needs | Provide any test accounts or services it asks for. Passwords go in your git-ignored `.env`, never in the committed test doc |
| 6. Manual Check | Lists the acceptance criteria and E2E results, then gives you the app to walk through | **Test the app and confirm in your own words** (hard gate) |
| 7. Ship | Checks that a git remote exists and you are signed in, asks you to confirm the remote, then pushes and opens one pull request with a structured description (including migration and rollback notes when the plan changes the schema), reads the CI status once and records it, adds an entry to your project's own `CHANGELOG.md` if one exists, and records the feature as shipped | Confirm the remote; review and merge the pull request yourself |

You own the merge and deployment. The AI asks before pushing or opening a pull request. Without a remote or sign-in, it commits on the feature branch and tells you how to publish later. If CI fails, the AI returns to Review once. If CI fails again, it asks how to proceed.

Before the commit, Ship reads `docs/ship-checklist.md`, a per-project list of what must not be forgotten (docs, changelog, config and env, migrations, tests and CI, tracking, PR and release), and reports each applicable item as `pass`, `fixed`, `n/a` or `blocked` with evidence. Ship has no gate of its own: it stops and asks only when an applicable item is unmet or the checklist is missing. A missing checklist is generated first from a scan of your project, and you review it once before it is used. Projects on an older kit get it from the [project upgrade](/phases/upgrade).

Shipped features are recorded as `shipped` events in `docs/backlog.json`; `docs/backlog.html` and the roadmap table are generated from it.

---

## Feature-by-Feature Runs

With `scope: feature` (experimental, not yet validated in a test round), the cycle repeats. After Ship, the next `pending` feature starts at Step 1, with its own spec, branch, and pull request. Each feature is shipped on its own, so a problem found in one does not hold up the others.

Features that depend on each other are built in dependency order. The build order is in the roadmap.

---

## Pausing Between Sessions

Long runs can outgrow one conversation. The AI offers a session checkpoint at every clean seam: after the plan, the implementation, the review, and (with `scope: feature` and features left) after Ship. Say "hand over" to save `docs/handover.md` and continue in a new session. You can also ask at any time. If you simply close the chat, open a new one and say `Start using kit/START.md`: it finds the first unfinished step in `docs/phase-2-session.md` and gives you the prompt to resume. See [Resuming in a New Session](/guides/resuming-a-session). The one-time Phase 1 to Phase 2 handoff prompt is separate.

---

## When Something Goes Wrong

- **The spec is wrong.** Say so at the spec gate. The AI revises the spec and asks again; nothing is built until you approve it.
- **The plan is too big.** Under `scope: all`, the AI may suggest switching to `scope: feature`. Agree only if you want the release split.
- **The manual check fails.** Describe what you saw. The AI fixes it on the same branch, reruns the affected tests, and asks you to check again.
- **A bug turns up after shipping.** Use the [bug-fix workflow](/phases/bug-fix), not another Phase 2 run.
- **One feature should be added.** Use the [Maintenance workflow](/phases/phase-maintenance).
