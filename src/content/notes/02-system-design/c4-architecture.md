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
  <img class="diagram-img diagram-img-light" src="/diagrams/c4-architecture-light.svg" alt="C4 Architecture Diagram diagram" width="760" height="460" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/c4-architecture-dark.svg" alt="C4 Architecture Diagram diagram" width="760" height="460" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this in design docs and onboarding to show every app, API, queue, database, and third-party service in one frame.

> **Skip when:** You need to show the exact step-by-step timing or order of calls across services — use a [Sequence Diagram](#sequence-diagram).
