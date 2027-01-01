---
title: Conversion & Funnel Flow
description: Track how users progress and drop off through a multi-step acquisition, activation, or checkout pipeline.
phase: discovery
order: 4
roles: [PM]
diagramType: Funnel Flow
tags: [funnel, conversion, growth, analytics, drop-off]
tools: [Mermaid, Amplitude, Mixpanel]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/funnel-conversion-flow-light.svg" alt="Conversion & Funnel Flow diagram" width="1327" height="316" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/funnel-conversion-flow-dark.svg" alt="Conversion & Funnel Flow diagram" width="1327" height="316" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Growth & activation diagnosis (PM)**: Expose the single steepest drop-off step so experiments target the highest-leverage bottleneck.
- **Instrumentation specs (PM + SWE)**: Agree on the exact analytics events (`signup_started`, `project_deployed`) engineers must emit before shipping.
- **Checkout & pricing reviews**: Compare funnel conversion before and after removing steps or changing paywall placement.
- **Executive updates**: Communicate product health in one glance without burying numbers in a spreadsheet.

> **Skip when:** Users loop freely between states rather than moving linearly toward a goal — use a [State Machine](#state-machine).
