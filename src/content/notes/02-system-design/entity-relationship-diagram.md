---
title: Entity-Relationship Diagram (ERD)
description: Define database tables, primary/foreign keys, and cardinality (1-to-1, 1-to-many, many-to-many) before writing migrations.
phase: system-design
order: 3
roles: [SWE]
diagramType: Entity-Relationship Diagram
tags: [database, sql, schema, data-modeling, postgres]
tools: [Mermaid, dbdiagram.io, Drizzle Studio]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/entity-relationship-diagram-light.svg" alt="Entity-Relationship Diagram (ERD) diagram" width="760" height="460" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/entity-relationship-diagram-dark.svg" alt="Entity-Relationship Diagram (ERD) diagram" width="760" height="460" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this before writing database migrations to verify tables, keys, cardinality, and multi-tenant ownership boundaries.

> **Skip when:** You're modeling in-memory object methods and interfaces rather than persisted tables — use a [Class & Domain Model](#class-domain-diagram).
