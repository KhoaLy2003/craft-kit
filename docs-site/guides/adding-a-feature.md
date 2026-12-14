# Add a feature to a shipped product

Use Maintenance for a new capability after release. In a fresh AI session at the project root, send:

```text
Run Maintenance using kit/phase-maintenance.md.
```

Choose **add a new feature**. Describe what the feature does, who needs it, and what it touches. For example, “Let store managers export the orders list as CSV.”

1. **Review the fit.** The AI checks the request against the project's architecture, coding rules, data model, flows, and design. If the request conflicts with an approved decision, choose whether to change the documents, narrow the feature, or drop it.
2. **Check the registered feature.** Maintenance saves the intake in `docs/specs/<feature-slug>/intake.md` and records the feature in the roadmap and backlog.
3. **Start the build.** Send the Phase 2 prompt it prints in a new session. [Build planned features](/guides/phase-2-build) explains what you approve during the build.

Maintenance expects the roadmap, backlog, constitution, and architecture. If the project is missing kit documents, start with [Use an existing codebase](/guides/existing-projects).

For a role-based admin area, follow [Add an admin site](/guides/admin-site). For a broken feature, use [Fix a bug](/guides/fixing-a-bug).

Maintenance and Phase 2 feature scope are experimental. See the [Maintenance workflow reference](/phases/phase-maintenance).
