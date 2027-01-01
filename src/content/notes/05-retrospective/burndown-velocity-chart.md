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

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/burndown-velocity-chart-light.svg" alt="Sprint Burndown & Trend Chart diagram" width="700" height="500" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/burndown-velocity-chart-dark.svg" alt="Sprint Burndown & Trend Chart diagram" width="700" height="500" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Sprint retrospectives (PM)**: Diagnose flatlines (blocked reviews, unclear specs) or sudden spikes (mid-sprint scope creep).
- **Release burnup tracking**: Plot *completed scope* vs. *total scope* so stakeholders see when added requests push out the launch date.
- **Latency & error trends (SWE)**: Visualize p50/p95/p99 latency or weekly crash rates across releases in engineering reviews.
- **Capacity forecasting**: Track completed points or PR throughput over 6+ sprints to calibrate realistic team commitments.

> **Skip when:** You need to show proportional breakdown of a single total rather than change over time — use a [Metrics Breakdown Chart](#metrics-breakdown-pie).
