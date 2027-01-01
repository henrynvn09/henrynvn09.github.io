---
title: Event Storming & Event-Driven Flow
description: Model asynchronous business workflows using Commands, Aggregates, Domain Events, Policies, and Read Models.
phase: system-design
order: 7
roles: [SWE, PM]
diagramType: Event Storming
tags: [ddd, event-driven, cqrs, kafka, domain-events, pubsub]
tools: [Miro, FigJam, Excalidraw]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/event-storming-light.svg" alt="Event Storming diagram" width="1362" height="241" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/event-storming-dark.svg" alt="Event Storming diagram" width="1362" height="241" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Event-driven microservice design (SWE)**: Agree on event names (`OrderPlaced`, `PaymentCaptured`), producers, and downstream consumers before defining topics.
- **Domain discovery workshops (PM + SWE)**: Build a shared ubiquitous language by mapping real business events on a timeline without arguing about SQL tables.
- **CQRS & read-model planning**: Clarify how projections and materialized views stay eventually consistent with write aggregates.
- **Saga & failure compensation**: Identify which policies need compensating events (e.g., `ReleaseInventory`) when a downstream step fails.

> **Skip when:** Services communicate purely via synchronous request/response RPCs — use a [Sequence Diagram](#sequence-diagram).
