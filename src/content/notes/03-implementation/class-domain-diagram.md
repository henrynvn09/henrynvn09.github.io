---
title: Class & Domain Model
description: Sketch module interfaces, domain entities, composition, and dependency direction before writing core abstractions.
phase: implementation
order: 2
roles: [SWE]
diagramType: Class Diagram
tags: [oop, interfaces, domain-model, architecture, typescript]
tools: [Mermaid, PlantUML]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/class-domain-diagram-light.svg" alt="Class & Domain Model diagram" width="805" height="576" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/class-domain-diagram-dark.svg" alt="Class & Domain Model diagram" width="805" height="576" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this when designing core interfaces, SDKs, or refactors to check dependency direction and avoid circular coupling.

> **Skip when:** You're designing physical database tables and foreign keys — use an [Entity-Relationship Diagram](#entity-relationship-diagram).
