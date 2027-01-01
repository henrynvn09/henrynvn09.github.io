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

## Use Cases

- **Interface & plugin design (SWE)**: Validate dependency inversion (e.g., `NotificationService` depending on `Channel`, not concrete providers).
- **Refactoring tightly coupled modules**: Spot circular dependencies or "god classes" before moving files around.
- **SDK & public API design**: Review method signatures, return types, and composition hierarchy with reviewers early.
- **DDD / bounded contexts**: Show aggregate roots and value objects without tying them to SQL column details.

> **Skip when:** You're designing physical database tables and foreign keys — use an [Entity-Relationship Diagram](#entity-relationship-diagram).
