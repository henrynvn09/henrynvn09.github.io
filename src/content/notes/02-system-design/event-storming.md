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

**When to use:** Use this when designing event-driven or pub/sub systems to agree on domain events, producers, consumers, and failure sagas.

> **Skip when:** Services communicate purely via synchronous request/response RPCs — use a [Sequence Diagram](#sequence-diagram).
