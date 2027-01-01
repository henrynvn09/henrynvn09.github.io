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
  <img class="diagram-img diagram-img-light" src="/diagrams/component-diagram-light.svg" alt="UML Component Diagram" width="1944" height="239" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/component-diagram-dark.svg" alt="UML Component Diagram" width="1944" height="239" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this to define clean module boundaries and swappable adapter interfaces (e.g., payment or storage providers) inside a service.

> **Skip when:** You only need raw package import trees in a monorepo — use a [Module Dependency Graph](#dependency-graph).
