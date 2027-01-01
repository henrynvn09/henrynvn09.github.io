---
title: Fishbone (Ishikawa) Root Cause Tree
description: Group contributing factors behind an outage or missed metric across Code, Infrastructure, Process, and Observability.
phase: retrospective
order: 5
roles: [SWE, PM]
diagramType: Fishbone / Root Cause Diagram
tags: [postmortem, rca, fishbone, ishikawa, reliability, retro]
tools: [Miro, FigJam, Notion]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/fishbone-root-cause-light.svg" alt="Fishbone Root Cause Tree diagram" width="469" height="994" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/fishbone-root-cause-dark.svg" alt="Fishbone Root Cause Tree diagram" width="469" height="994" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Blameless postmortems (SWE + SRE)**: Move beyond "one bad deploy" to capture all systemic contributors (missing index + no staging load test + late alert).
- **Churn or conversion drops (PM)**: Categorize product metric regressions across UX, Performance, Pricing, and Acquisition channels.
- **Action-item prioritization**: Turn each leaf cause into a concrete, assigned follow-up ticket that prevents recurrence.
- **Recurring bug clusters**: Diagnose why a specific subsystem keeps producing regressions sprint after sprint.

> **Skip when:** You want the chronological minute-by-minute sequence of what happened during an outage — use the timeline in [Metrics & Effort Breakdown](#metrics-breakdown-pie).
