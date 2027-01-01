---
title: UML Component Diagram
description: Show how a service or application is wired together from modular components, provided APIs, and required adapter interfaces.
phase: system-design
order: 6
roles: [SWE]
diagramType: Component Diagram
tags: [uml, components, hexagonal, ports-and-adapters, modularity]
tools: [PlantUML, Visual Paradigm, Lucidchart]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/component-diagram-light.svg" alt="UML Component Diagram" width="466" height="984" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/component-diagram-dark.svg" alt="UML Component Diagram" width="466" height="984" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Hexagonal / Clean Architecture design (SWE)**: Make provided APIs (`<<provided>>`) and swappable external ports (`<<required>>`) explicit.
- **Vendor swap planning**: Verify that replacing Stripe, SendGrid, or S3 only touches one adapter component instead of leaking into core domain logic.
- **Large service decomposition**: Bridge the gap between high-level [C4 Architecture](#c4-architecture) and low-level [Class Diagrams](#class-domain-diagram).
- **Team ownership boundaries**: Assign clear module contracts between teams sharing a codebase.

> **Skip when:** You only need raw package import trees in a monorepo — use a [Module Dependency Graph](#dependency-graph).
