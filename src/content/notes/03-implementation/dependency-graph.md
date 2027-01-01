---
title: Module & Package Dependency Graph
description: Visualize import relationships across apps and shared libraries in a monorepo to enforce clean layering and prevent cycles.
phase: implementation
order: 6
roles: [SWE]
diagramType: Dependency Graph
tags: [monorepo, architecture, packages, imports, build-order]
tools: [Turborepo, Nx Graph, Dependency Cruiser]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/dependency-graph-light.svg" alt="Module & Package Dependency Graph" width="701" height="560" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/dependency-graph-dark.svg" alt="Module & Package Dependency Graph" width="701" height="560" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Monorepo boundary enforcement (SWE)**: Ensure leaf packages (`@pkg/utils`, `@pkg/domain-core`) never import upward from app layers (`@app/web`, `@app/api`).
- **Circular dependency elimination**: Expose tangled import cycles that break tree-shaking, bundlers, or incremental builds.
- **Blast-radius estimation**: Instantly see which apps must rebuild and re-test when a shared package changes.
- **Library extraction**: Plan how to split a shared module out of a monolith cleanly.

> **Skip when:** You're modeling runtime network traffic between deployed services — use a [C4 Architecture Diagram](#c4-architecture).
