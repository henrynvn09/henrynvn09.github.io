---
title: Kanban Board & WIP Limits
description: Visualize work-in-progress across workflow columns with explicit WIP caps to keep throughput smooth and expose stalled reviews.
phase: retrospective
order: 4
roles: [PM, SWE]
diagramType: Kanban Board
tags: [kanban, wip, agile, workflow, delivery, throughput]
tools: [Linear, Jira, GitHub Projects]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/kanban-board-light.svg" alt="Kanban Board diagram" width="1316" height="216" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/kanban-board-dark.svg" alt="Kanban Board diagram" width="1316" height="216" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this for continuous-delivery or on-call workstreams to cap WIP and expose bottlenecks like overflowing PR review queues.

> **Skip when:** You need calendar dates and cross-team dependency milestones — use a [Gantt & Delivery Roadmap](#gantt-roadmap).
