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

```mermaid
gantt
    title v2.0 Launch Plan
    dateFormat YYYY-MM-DD
    axisFormat %b %d

    section Discovery
    User interviews & PRD         :done,    d1, 2026-01-05, 7d
    Architecture RFC sign-off     :done,    d2, after d1, 4d

    section Engineering
    Database schema & API         :active,  e1, after d2, 10d
    Web UI & Cmd+K search         :         e2, after d2, 12d
    Integration & load testing    :         e3, after e1, 5d

    section Launch
    Internal dogfooding           :         l1, after e2, 4d
    Public GA Release             :milestone, m1, after l1, 0d
```

## Use Cases

- **Cross-team launch coordination (PM)**: Surface the critical path so design, backend, frontend, and marketing see what blocks launch.
- **Dependency risk checks (PM + SWE)**: Spot workstreams that cannot be parallelized (e.g., schema migrations before UI integration).
- **Quarterly planning**: Communicate realistic shipping windows and milestone dates to leadership without over-promising exact days.
- **Migration cutovers**: Sequence zero-downtime backfill, dual-write, read-switch, and cleanup windows.

> **Skip when:** You haven't decided *what* to build yet — prioritize first with a [Priority Quadrant](/notes/01-discovery/priority-quadrant).
