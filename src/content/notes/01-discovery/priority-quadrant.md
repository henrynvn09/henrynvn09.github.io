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

```mermaid
quadrantChart
    title Q1 Feature Prioritization (Impact vs. Effort)
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 Strategic Bets
    quadrant-2 Quick Wins
    quadrant-3 Fill-Ins
    quadrant-4 Time Sinks
    Cmd+K Search: [0.22, 0.84]
    OAuth Login: [0.35, 0.72]
    Realtime Collab: [0.85, 0.90]
    Custom Themes: [0.28, 0.34]
    Legacy XML Export: [0.76, 0.22]
    API Rate Limits: [0.42, 0.65]
```

## Use Cases

- **Backlog grooming & sprint cuts (PM)**: Surface *Quick Wins* (high impact, low effort) and clearly reject *Time Sinks* during planning.
- **Tech debt triage (SWE + PM)**: Plot **Blast Radius vs. Migration Cost** to justify infrastructure work alongside product features.
- **Risk assessment**: Map **Likelihood vs. Severity** before launching a billing, auth, or database migration.
- **Stakeholder alignment**: Defuse subjective priority debates by forcing every proposed item onto shared axes.

> **Skip when:** Items have hard sequential dependencies or strict target dates — use a [Gantt Roadmap](/notes/05-retrospective/gantt-roadmap) instead.
