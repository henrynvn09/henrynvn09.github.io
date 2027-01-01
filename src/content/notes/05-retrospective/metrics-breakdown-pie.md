---
title: Metrics & Effort Breakdown
description: Summarize where engineering time, bug categories, or release history went during quarterly reviews and retros.
phase: retrospective
order: 3
roles: [PM, SWE]
diagramType: Pie & Timeline Charts
tags: [retrospective, metrics, allocation, postmortem, timeline]
tools: [Mermaid, Linear, Datadog]
---

```mermaid
pie showData
    title Q4 Engineering Effort Allocation (%)
    "Core Product Features" : 48
    "Reliability & Tech Debt" : 22
    "Bug Fixes & On-Call" : 16
    "Tooling & DX" : 14
```

## Use Cases

- **Quarterly investment reviews (PM + EM)**: Show leadership the balance between new features, reliability, and unplanned support work.
- **Bug & incident taxonomy (SWE)**: Categorize a quarter's outages (e.g., *Config 40%, DB Locks 25%, Third-Party 20%, Code Bug 15%*) to justify systemic fixes.
- **Cloud cost attribution**: Break down monthly spend by service or environment to focus optimization efforts.
- **Postmortem timelines**: Pair a breakdown chart with a short chronological timeline (below) when writing incident recaps.

```mermaid
timeline
    title Postmortem Milestone Timeline
    T+0m : Deploy v2.4.1 rolls out to 100%
    T+7m : Error rate crosses 2% alert threshold
    T+12m : On-call identifies bad cache key migration
    T+17m : Rollback to v2.4.0 completes
    T+22m : p99 latency and error rates return to baseline
```

> **Skip when:** You have more than 6 slices or close percentages that are hard to compare visually — use a bar/XY chart ([Burndown & Trend Chart](/notes/05-retrospective/burndown-velocity-chart)) instead.
