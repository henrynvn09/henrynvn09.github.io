---
title: UML Use Case Diagram
description: Capture who interacts with a system (actors), what goals they accomplish, and where shared or optional sub-flows attach.
phase: discovery
order: 5
roles: [PM, SWE]
diagramType: Use Case Diagram
tags: [uml, requirements, actors, scope, prd]
tools: [Visual Paradigm, Lucidchart, PlantUML]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/use-case-diagram-light.svg" alt="UML Use Case Diagram" width="969" height="390" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/use-case-diagram-dark.svg" alt="UML Use Case Diagram" width="969" height="390" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **PRD & requirements kickoff (PM + SWE)**: Define system boundaries early — what is inside the product vs. handled by external actors (Stripe, OAuth, Admins).
- **Role & permission scoping**: Quickly verify which user personas can trigger sensitive actions like refunds, exports, or account deletion.
- **Shared behavior mapping**: Use `<<include>>` for mandatory shared steps (e.g., authentication) and `<<extend>>` for optional/conditional flows.
- **Stakeholder sign-off**: Give non-technical stakeholders a single-glance checklist of functional scope without technical jargon.

> **Skip when:** You need step-by-step message ordering or timing — use a [Sequence Diagram](#sequence-diagram).
