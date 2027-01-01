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

**When to use:** Use this when implementing concurrent fan-out/fan-in logic (parallel API calls or durable workflows) that must synchronize before proceeding.

> **Skip when:** Every step runs strictly one after another with no concurrency — a simpler [Flowchart](#flowchart-decision-tree) is cleaner.
