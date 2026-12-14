# Use an existing codebase

Install [Full Kit](/getting-started) in the project root, then choose the path that matches the files you already have. If you are unsure, send `Start using kit/START.md.` and follow the prompt it prints.

| Your project | Start here |
| --- | --- |
| Has code but lacks kit planning documents | [Adopt the codebase](#adopt-the-main-path) |
| Already uses an older version of CraftKit | [Update CraftKit and its project documents](/guides/update-kit) |
| Has the planning documents and pending features | [Build planned features](/guides/phase-2-build) |
| Has shipped and you want to register a new feature | [Add a feature](/guides/adding-a-feature) |

## Adopt the codebase {#adopt-the-main-path}

```text
Run Adopt using kit/phase-adopt.md.
```

The AI reads your code and drafts the baseline roadmap, backlog, architecture, coding rules, data model and flows. It also drafts API or design documentation when applicable. It labels what it knows from code or docs and calls out unknowns for you to check.

You approve the architecture, constitution, and baseline roadmap. The result is a pull request with the project documents. See the [Adopt workflow](/phases/adopt) for details. Adopt is experimental.

## Upgrade an older CraftKit project {#upgrading-a-project-built-on-an-older-kit}

Follow [Update CraftKit](/guides/update-kit) to refresh the installed files and run the project upgrade if migration modules are needed.

## Start building {#starting-phase-2}

Follow [Build planned features](/guides/phase-2-build) once the documents are ready and the backlog has something pending. If Adopt recorded only features that already exist, [add the next feature](/guides/adding-a-feature) first.

A developer joining the project can use the [onboarding guide](/guides/onboarding-a-developer) to generate a first-week reference.

## Prepare the documents yourself {#the-manual-way}

If you prefer to author the foundation yourself, use [Templates](/reference/templates) and check the prerequisites in the [Phase 2 workflow](/phases/phase-2). Put these files in the project's `docs/` directory.

| Document | What to include |
| --- | --- |
| `constitution.md` | Coding rules and the **Verification Commands** actually used in the project. |
| `architecture.md`, `data-model.md`, `flows.md` | Stack, module boundaries, entities and their relationships, and user or system flows. |
| `roadmap.md`, `backlog.json` | Scope (`all` or `feature`), feature IDs and priorities, build order, and what is pending. |
| `DESIGN.md` | The design system for a project with a visual interface. See [Prepare DESIGN.md](/guides/design-system). |
| `MODELS.md` | Capability tiers for your AI tools. The workflow can guide you through this setup. |

If you have a roadmap table but no backlog, ask the AI to build `docs/backlog.json` from it using the roadmap guidance in [Adopt](/phases/adopt). Phase 2 writes new specs and plans under `docs/specs/`.
