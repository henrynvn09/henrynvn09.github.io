---
title: Priority & Risk Quadrant (2×2)
description: Plot competing features, bugs, or technical bets across two axes (such as Impact vs. Effort) to make trade-offs obvious.
phase: discovery
order: 2
roles: [PM]
diagramType: Quadrant Chart
tags: [prioritization, strategy, impact-effort, risk, roadmap]
tools: [Mermaid, FigJam, Notion]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/priority-quadrant-light.svg" alt="Priority & Risk Quadrant (2×2) diagram" width="500" height="500" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/priority-quadrant-dark.svg" alt="Priority & Risk Quadrant (2×2) diagram" width="500" height="500" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Backlog grooming & sprint cuts (PM)**: Surface *Quick Wins* (high impact, low effort) and clearly reject *Time Sinks* during planning.
- **Tech debt triage (SWE + PM)**: Plot **Blast Radius vs. Migration Cost** to justify infrastructure work alongside product features.
- **Risk assessment**: Map **Likelihood vs. Severity** before launching a billing, auth, or database migration.
- **Stakeholder alignment**: Defuse subjective priority debates by forcing every proposed item onto shared axes.

> **Skip when:** Items have hard sequential dependencies or strict target dates — use a [Gantt Roadmap](#gantt-roadmap) instead.
