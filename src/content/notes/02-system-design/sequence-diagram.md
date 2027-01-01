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

**When to use:** Use this when designing OAuth handshakes, webhooks, retries, or distributed calls where exact request order and timing matter.

> **Skip when:** There are 8+ services and no strict ordering — use a [C4 Architecture Diagram](#c4-architecture) to avoid spaghetti lifelines.
