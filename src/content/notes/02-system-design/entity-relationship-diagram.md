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
  <img class="diagram-img diagram-img-light" src="/diagrams/entity-relationship-diagram-light.svg" alt="Entity-Relationship Diagram (ERD) diagram" width="701" height="956" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/entity-relationship-diagram-dark.svg" alt="Entity-Relationship Diagram (ERD) diagram" width="701" height="956" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Schema design reviews (SWE)**: Catch missing join tables, bad foreign keys, or accidental N+1 query shapes before migrating production.
- **Multi-tenant modeling**: Make ownership boundaries (`workspace_id` / `org_id`) explicit so row-level isolation is airtight.
- **Shared domain vocabulary (SWE + PM)**: Clarify whether a user can belong to multiple workspaces or an issue can have multiple assignees.
- **Analytics & warehousing**: Document fact/dimension table joins for downstream BI queries.

> **Skip when:** You're modeling in-memory object methods and interfaces rather than persisted tables — use a [Class & Domain Model](#class-domain-diagram).
