---
title: Mindmap & Opportunity Tree
description: Break an ambiguous product outcome into customer opportunities, solution ideas, and testable experiments.
phase: discovery
order: 3
roles: [PM, SWE]
diagramType: Mindmap
tags: [brainstorming, opportunity-solution-tree, discovery, ideation]
tools: [Mermaid, Miro, Excalidraw]
---

```mermaid
mindmap
  root((Increase Weekly Active Users))
    Slow First-Time Setup
      Auto-detect framework
      One-click starter template
    Low Return Visits
      Weekly digest email
      Saved filter presets
    Hard to Share Work
      Public read-only links
      Embeddable preview cards
```

## Use Cases

- **Opportunity Solution Trees (PM)**: Connect a single measurable outcome to distinct user problems before jumping into solutions.
- **RFC & design brainstorming (SWE)**: Rapidly enumerate failure modes, edge cases, or subsystem boundaries during kickoff.
- **Scope breakdown**: Decompose a vague epic ("Improve Search") into concrete sub-areas for story mapping.
- **Knowledge organization**: Map unfamiliar codebases, vendor ecosystems, or domain concepts hierarchically.

> **Skip when:** You need to show ordering, data flow, or exact causality between branches — use a [Flowchart](/notes/03-implementation/flowchart-decision-tree) or [Data Pipeline](/notes/03-implementation/data-pipeline-dag).
