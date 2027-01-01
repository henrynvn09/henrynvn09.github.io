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

```mermaid
gitGraph
    commit id: "init"
    branch feat/search
    checkout feat/search
    commit id: "index-json"
    commit id: "cmd-k-ui"
    checkout main
    merge feat/search tag: "v1.1.0"
    branch hotfix/safari-dialog
    checkout hotfix/safari-dialog
    commit id: "fix-backdrop"
    checkout main
    merge hotfix/safari-dialog tag: "v1.1.1"
```

## Use Cases

- **Team workflow docs (SWE)**: Align on Trunk-Based Development vs. Release Branches vs. GitFlow in `CONTRIBUTING.md`.
- **Hotfix runbooks**: Show exact cherry-pick or backport paths when patching a live production release.
- **CI/CD trigger planning**: Clarify which branch merges or semver tags kick off staging vs. production deploys.
- **Onboarding**: Prevent messy rebases and broken release branches for new contributors.

> **Skip when:** You want to visualize a high-level schedule with calendar dates rather than branch topology — use a [Gantt Roadmap](/notes/05-retrospective/gantt-roadmap).
