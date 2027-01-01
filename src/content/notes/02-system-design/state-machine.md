---
title: State Machine Diagram
description: Enumerate every valid lifecycle state, allowed transition, and trigger for an entity so illegal states become impossible.
phase: system-design
order: 4
roles: [SWE, PM]
diagramType: State Machine
tags: [state, lifecycle, orders, billing, workflows]
tools: [Mermaid, XState / Stately, PlantUML]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/state-machine-light.svg" alt="State Machine Diagram diagram" width="499" height="787" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/state-machine-dark.svg" alt="State Machine Diagram diagram" width="499" height="787" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Order, billing, and subscription lifecycles (PM + SWE)**: Nail down edge transitions (e.g., *can a Shipped order be Cancelled, or only Refunded?*).
- **UI component states (SWE)**: Model async modals, uploads, or multi-step forms (`idle → loading → success | error`) to prevent double-submits.
- **Background jobs & approvals**: Specify retryable vs. terminal states (`queued → running → failed → retrying | dead_letter`).
- **QA test matrix**: Every arrow in the diagram becomes an explicit automated test case.

> **Skip when:** You're mapping a one-off procedural algorithm with lots of yes/no checks rather than persistent entity states — use a [Flowchart](#flowchart-decision-tree).
