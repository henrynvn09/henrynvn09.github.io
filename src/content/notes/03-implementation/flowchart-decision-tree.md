---
title: Flowchart & Decision Tree
description: Map branching conditionals, validation checks, retries, and fallback paths step by step.
phase: implementation
order: 1
roles: [SWE, PM]
diagramType: Flowchart
tags: [logic, branching, rules, permissions, algorithm]
tools: [Mermaid, Excalidraw, Lucidchart]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/flowchart-decision-tree-light.svg" alt="Flowchart & Decision Tree diagram" width="659" height="1099" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/flowchart-decision-tree-dark.svg" alt="Flowchart & Decision Tree diagram" width="659" height="1099" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Complex business rules (PM + SWE)**: Document pricing tiers, eligibility checks, permission guards, or feature-flag rollouts unambiguously.
- **Debugging & edge-case checks (SWE)**: Trace every branch of middleware, auth validation, or retry backoff before implementing.
- **Support escalation trees**: Give support or on-call responders a clear yes/no path to diagnose user issues.
- **PR explanations**: Attach a small flowchart in a pull request description when refactoring tangled `if/else` logic.

> **Skip when:** Multiple services exchange messages back and forth over time — use a [Sequence Diagram](#sequence-diagram).
