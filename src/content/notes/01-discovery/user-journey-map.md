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

```mermaid
journey
    title New User Onboarding Flow
    section Sign Up
      Land on homepage: 4: User
      Click Sign Up with GitHub: 5: User
      Wait for email verification: 2: User
    section First Value
      Connect first repository: 4: User
      Configure build settings: 2: User, Docs
      See live deployed site: 5: User
```

## Use Cases

- **Onboarding audits (PM)**: Pinpoint exact steps where user sentiment drops (scores 1–2) to prioritize activation fixes.
- **Cross-functional alignment (PM + SWE)**: Give engineers empathy for how backend delays (e.g., slow emails, cold starts) feel to end users.
- **Feature scoping**: Separate "happy path" steps from edge cases that need fallback UX before writing a PRD.
- **Support & churn triage**: Map recurring user complaints directly onto the lifecycle stage where friction originates.

> **Skip when:** You need conditional branching logic or technical API error paths — use a [Flowchart](/notes/03-implementation/flowchart-decision-tree) or [Sequence Diagram](/notes/02-system-design/sequence-diagram) instead.
