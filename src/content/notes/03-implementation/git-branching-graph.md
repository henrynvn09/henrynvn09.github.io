---
title: Git Branching Strategy (gitGraph)
description: Document how feature branches, releases, tags, and hotfixes merge into main across your team.
phase: implementation
order: 3
roles: [SWE]
diagramType: Git Graph
tags: [git, release, ci-cd, trunk-based, hotfix]
tools: [Mermaid]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/git-branching-graph-light.svg" alt="Git Branching Strategy (gitGraph) diagram" width="514" height="291" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/git-branching-graph-dark.svg" alt="Git Branching Strategy (gitGraph) diagram" width="514" height="291" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this in `CONTRIBUTING.md` or release runbooks to align the team on trunk-based merges, release tags, and production hotfixes.

> **Skip when:** You want to visualize a high-level schedule with calendar dates rather than branch topology — use a [Gantt Roadmap](#gantt-roadmap).
