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

**When to use:** Use this for orders, billing, jobs, or complex UI flows to define every legal transition and make invalid states impossible.

> **Skip when:** You're mapping a one-off procedural algorithm with lots of yes/no checks rather than persistent entity states — use a [Flowchart](#flowchart-decision-tree).
