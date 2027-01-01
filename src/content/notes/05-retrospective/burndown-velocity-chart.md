---
title: Sprint Burndown & Trend Chart
description: Compare remaining work or operational metrics over time against an ideal trajectory using clean XY line/bar charts.
phase: retrospective
order: 2
roles: [PM]
diagramType: XY Chart (Burndown / Trend)
tags: [burndown, sprint, velocity, metrics, agile, charts]
tools: [Mermaid, Linear Insights, Jira, Grafana]
---

```mermaid
xychart-beta
    title "Sprint 14 Burndown (Remaining Story Points)"
    x-axis [D1, D2, D3, D4, D5, D6, D7, D8, D9, D10]
    y-axis "Points Remaining" 0 --> 45
    line "Ideal" [40, 36, 31, 27, 22, 18, 13, 9, 4, 0]
    line "Actual" [40, 38, 36, 35, 29, 26, 18, 12, 6, 3]
```

## Use Cases

- **Sprint retrospectives (PM)**: Diagnose flatlines (blocked reviews, unclear specs) or sudden spikes (mid-sprint scope creep).
- **Release burnup tracking**: Plot *completed scope* vs. *total scope* so stakeholders see when added requests push out the launch date.
- **Latency & error trends (SWE)**: Visualize p50/p95/p99 latency or weekly crash rates across releases in engineering reviews.
- **Capacity forecasting**: Track completed points or PR throughput over 6+ sprints to calibrate realistic team commitments.

> **Skip when:** You need to show proportional breakdown of a single total rather than change over time — use a [Metrics Breakdown Chart](/notes/05-retrospective/metrics-breakdown-pie).
