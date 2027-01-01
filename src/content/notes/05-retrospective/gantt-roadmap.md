---
title: Gantt & Delivery Roadmap
description: Schedule workstreams, parallel tracks, dependencies, and release milestones on a shared calendar timeline.
phase: retrospective
order: 1
roles: [PM, SWE]
diagramType: Gantt Chart
tags: [roadmap, gantt, milestones, scheduling, launch]
tools: [Mermaid, Linear, Notion, Jira]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/gantt-roadmap-light.svg" alt="Gantt & Delivery Roadmap diagram" width="1200" height="268" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/gantt-roadmap-dark.svg" alt="Gantt & Delivery Roadmap diagram" width="1200" height="268" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Cross-team launch coordination (PM)**: Surface the critical path so design, backend, frontend, and marketing see what blocks launch.
- **Dependency risk checks (PM + SWE)**: Spot workstreams that cannot be parallelized (e.g., schema migrations before UI integration).
- **Quarterly planning**: Communicate realistic shipping windows and milestone dates to leadership without over-promising exact days.
- **Migration cutovers**: Sequence zero-downtime backfill, dual-write, read-switch, and cleanup windows.

> **Skip when:** You haven't decided *what* to build yet — prioritize first with a [Priority Quadrant](#priority-quadrant).
