---
title: Sankey Traffic & Budget Flow
description: Show proportional volume splitting and merging across channels, user retention paths, or cloud spend categories.
phase: retrospective
order: 6
roles: [PM, SWE]
diagramType: Sankey Diagram
tags: [sankey, analytics, traffic, retention, budget, finops]
tools: [Amplitude, Looker, Observable]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/sankey-flow-chart-light.svg" alt="Sankey Traffic and Budget Flow diagram" width="600" height="401" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/sankey-flow-chart-dark.svg" alt="Sankey Traffic and Budget Flow diagram" width="600" height="401" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Multi-channel acquisition & retention (PM)**: See which acquisition channels (Organic vs. Social vs. Direct) actually convert into Day-30 retained users vs. bouncing.
- **Cloud FinOps & cost flow (SWE + EM)**: Trace total monthly AWS/GCP spend flowing into environments (`prod`/`staging`), services, and resource types (compute/DB/egress).
- **User navigation pathing**: Visualize where users branch after landing on a dashboard or completing onboarding.
- **Quarterly executive reviews**: Communicate complex multi-stage volume splits far more intuitively than nested tables.

> **Skip when:** You only have a single linear funnel with one entry source — a [Conversion & Funnel Flow](#funnel-conversion-flow) is simpler.
