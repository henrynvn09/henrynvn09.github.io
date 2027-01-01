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
  <img class="diagram-img diagram-img-light" src="/diagrams/fishbone-root-cause-light.svg" alt="Fishbone Root Cause Tree diagram" width="1506" height="329" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/fishbone-root-cause-dark.svg" alt="Fishbone Root Cause Tree diagram" width="1506" height="329" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this in blameless postmortems to group all systemic contributors (code, infra, process, alerts) behind an incident into action items.

> **Skip when:** You want the chronological minute-by-minute sequence of what happened during an outage — use the timeline in [Metrics & Effort Breakdown](#metrics-breakdown-pie).
