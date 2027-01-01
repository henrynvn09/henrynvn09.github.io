---
title: User Journey Map
description: Visualize step-by-step user actions, touchpoints, and sentiment across a product workflow to spot friction early.
phase: discovery
order: 1
roles: [PM, SWE]
diagramType: User Journey Map
tags: [ux, discovery, onboarding, sentiment, customer-experience]
tools: [Mermaid, FigJam, Miro]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/user-journey-map-light.svg" alt="User Journey Map diagram" width="1438" height="476" fetchpriority="high" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/user-journey-map-dark.svg" alt="User Journey Map diagram" width="1438" height="476" fetchpriority="high" decoding="async" />
</figure>

## Use Cases

- **Onboarding audits (PM)**: Pinpoint exact steps where user sentiment drops (scores 1–2) to prioritize activation fixes.
- **Cross-functional alignment (PM + SWE)**: Give engineers empathy for how backend delays (e.g., slow emails, cold starts) feel to end users.
- **Feature scoping**: Separate "happy path" steps from edge cases that need fallback UX before writing a PRD.
- **Support & churn triage**: Map recurring user complaints directly onto the lifecycle stage where friction originates.

> **Skip when:** You need conditional branching logic or technical API error paths — use a [Flowchart](#flowchart-decision-tree) or [Sequence Diagram](#sequence-diagram) instead.
