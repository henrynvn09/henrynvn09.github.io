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

## Use Cases

- **Daily standups & flow health (PM + SWE)**: Spot pileups immediately (e.g., 6 items stuck in *In Review* while engineers keep starting new work).
- **WIP limit enforcement**: Cap *In Progress* and *In Review* columns so the team finishes started work before pulling fresh tickets.
- **Continuous delivery & ops teams**: Ideal for support, platform, or bug-fix streams that don't fit rigid two-week sprint boxes.
- **Onboarding team process**: Make the exact definition of each column (*Ready*, *In Review*, *Done*) transparent to everyone.

> **Skip when:** You need calendar dates and cross-team dependency milestones — use a [Gantt & Delivery Roadmap](#gantt-roadmap).
