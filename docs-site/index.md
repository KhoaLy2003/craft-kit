---
layout: home

hero:
  name: CraftKit
  text: Build and ship with AI
  tagline: Give your AI coding assistant a project workflow. Review the plan and test the result before it ships.
  actions:
    - theme: brand
      text: Install and start
      link: /getting-started
    - theme: alt
      text: Find a prompt
      link: /guides/what-to-say
---

<script setup>
import { withBase } from 'vitepress'
</script>

## What do you want to do? {#explore-the-docs}

<div class="task-links">

[**Start a new product**<br>Turn an idea or existing requirements into a project foundation.](/guides/phase-1-bootstrap)

[**Build planned features**<br>Review the spec and plan, then test the working product.](/guides/phase-2-build)

[**Use an existing codebase**<br>Choose Adopt, Upgrade, or go straight to building.](/guides/existing-projects)

[**Fix a bug**<br>Describe what broke and approve the diagnosis before the fix.](/guides/fixing-a-bug)

[**Add a feature**<br>Fit a request into your shipped product and start the next build.](/guides/adding-a-feature)

[**Resume a workflow**<br>Pick up at the first unfinished step in a new AI session.](/guides/resuming-a-session)

</div>

## See how the workflows fit together {#the-big-picture}

Phase 1 sets up a new product. Phase 2 builds and ships the planned features. CraftKit also has workflows for existing code and projects that have already shipped.

<a class="workflow-preview" :href="withBase('/diagrams/overview.html')">
  <img :src="withBase('/diagrams/overview-preview.png')" alt="" loading="lazy" />
  <span>Open the interactive workflow map</span>
</a>
