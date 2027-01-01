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

```mermaid
flowchart LR
    A["Landing Page<br/>10,000 visits (100%)"] --> B["Sign Up Started<br/>2,400 users (24%)"]
    B --> C["Account Created<br/>1,680 users (16.8%)"]
    C --> D["First Project Live<br/>890 users (8.9%)"]
    D --> E["Day-7 Retained<br/>510 users (5.1%)"]

    B -. "30% drop" .-> X1["OAuth / Form Friction"]
    C -. "47% drop" .-> X2["Empty State Confusion"]
```

## Use Cases

- **Growth & activation diagnosis (PM)**: Expose the single steepest drop-off step so experiments target the highest-leverage bottleneck.
- **Instrumentation specs (PM + SWE)**: Agree on the exact analytics events (`signup_started`, `project_deployed`) engineers must emit before shipping.
- **Checkout & pricing reviews**: Compare funnel conversion before and after removing steps or changing paywall placement.
- **Executive updates**: Communicate product health in one glance without burying numbers in a spreadsheet.

> **Skip when:** Users loop freely between states rather than moving linearly toward a goal — use a [State Machine](/notes/02-system-design/state-machine).
