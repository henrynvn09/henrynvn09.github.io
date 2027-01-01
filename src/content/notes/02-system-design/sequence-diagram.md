---
title: Sequence Diagram
description: Trace time-ordered messages, sync/async handoffs, and error paths between clients, services, and external APIs.
phase: system-design
order: 2
roles: [SWE, PM]
diagramType: Sequence Diagram
tags: [api, auth, webhooks, concurrency, protocol]
tools: [Mermaid, PlantUML, Sequencediagram.org]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/sequence-diagram-light.svg" alt="Sequence Diagram diagram" width="1338" height="635" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/sequence-diagram-dark.svg" alt="Sequence Diagram diagram" width="1338" height="635" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **API & auth flows (SWE)**: Document OAuth handshakes, webhook retries, idempotency keys, and token refresh loops clearly.
- **Race condition hunting**: Expose timing gaps between async workers, cache invalidations, and database commits.
- **Frontend–backend contracts (SWE + PM)**: Align on loading states, optimistic updates, and failure responses before coding.
- **Third-party integrations**: Verify exact callback order and timeout expectations with payment or messaging providers.

> **Skip when:** There are 8+ services and no strict ordering — use a [C4 Architecture Diagram](#c4-architecture) to avoid spaghetti lifelines.
