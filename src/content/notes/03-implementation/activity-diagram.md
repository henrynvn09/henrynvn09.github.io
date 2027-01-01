---
title: UML Activity Diagram (Fork / Join)
description: Model parallel execution branches, synchronization joins, and decision guards inside a concurrent workflow.
phase: implementation
order: 5
roles: [SWE, PM]
diagramType: Activity Diagram
tags: [uml, concurrency, parallel, fork-join, workflow]
tools: [PlantUML, Visual Paradigm, Lucidchart]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/activity-diagram-light.svg" alt="UML Activity Diagram" width="656" height="966" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/activity-diagram-dark.svg" alt="UML Activity Diagram" width="656" height="966" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Parallel backend fan-out (SWE)**: Document `Promise.all` / goroutine fan-out work (e.g., running inventory, fraud, and tax checks concurrently before joining).
- **Multi-step business approvals (PM + SWE)**: Show parallel sign-offs that must all complete before an order or contract moves forward.
- **Latency optimization reviews**: Spot sequential steps that can be forked in parallel to cut wall-clock response time.
- **Workflow engine design**: Spec Temporal, Step Functions, or Inngest durable execution flows.

> **Skip when:** Every step runs strictly one after another with no concurrency — a simpler [Flowchart](#flowchart-decision-tree) is cleaner.
