---
title: C4 Architecture Diagram
description: Communicate system boundaries, core containers (apps, APIs, databases), and external dependencies at the right zoom level.
phase: system-design
order: 1
roles: [SWE, PM]
diagramType: System Architecture (C4)
tags: [architecture, c4, system-design, microservices, containers]
tools: [Mermaid, Structurizr, Excalidraw]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/c4-architecture-light.svg" alt="C4 Architecture Diagram diagram" width="618" height="857" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/c4-architecture-dark.svg" alt="C4 Architecture Diagram diagram" width="618" height="857" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Design docs & RFCs (SWE)**: Establish a shared mental model of every service, data store, and third-party integration in one frame.
- **Onboarding new engineers**: Answer "where does this code live and what talks to what?" in 60 seconds.
- **PM / Engineering kickoff**: Clarify which external dependencies (Stripe, Auth0, LLMs) introduce cost, latency, or vendor risk.
- **Zooming by audience**: Show **Context** (boxes = systems) to PMs/leadership, and **Container/Component** level to engineers.

> **Skip when:** You need to show the exact step-by-step timing or order of calls across services — use a [Sequence Diagram](#sequence-diagram).
