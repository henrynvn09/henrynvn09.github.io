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

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/metrics-breakdown-pie-light.svg" alt="Metrics & Effort Breakdown diagram" width="732" height="450" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/metrics-breakdown-pie-dark.svg" alt="Metrics & Effort Breakdown diagram" width="732" height="450" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Quarterly investment reviews (PM + EM)**: Show leadership the balance between new features, reliability, and unplanned support work.
- **Bug & incident taxonomy (SWE)**: Categorize a quarter's outages (e.g., *Config 40%, DB Locks 25%, Third-Party 20%, Code Bug 15%*) to justify systemic fixes.
- **Cloud cost attribution**: Break down monthly spend by service or environment to focus optimization efforts.
- **Postmortem timelines**: Pair a breakdown chart with a short chronological timeline (below) when writing incident recaps.

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/metrics-breakdown-pie-2-light.svg" alt="Metrics & Effort Breakdown example 2" width="1390" height="519" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/metrics-breakdown-pie-2-dark.svg" alt="Metrics & Effort Breakdown example 2" width="1390" height="519" loading="lazy" decoding="async" />
</figure>

> **Skip when:** You have more than 6 slices or close percentages that are hard to compare visually — use a bar/XY chart ([Burndown & Trend Chart](#burndown-velocity-chart)) instead.
